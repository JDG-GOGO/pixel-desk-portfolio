import assert from 'node:assert/strict';
import { WORLD, locations, obstacles } from '../src/config/world.ts';
import { isWalkable, movePlayer, nearestLocation } from '../src/scene/physics.ts';

let count = 0;
function check(name, work) { work();count++;console.log('PASS',name); }
check('Initial position is walkable; no false nearby location', () => { assert.ok(isWalkable(WORLD.spawn));assert.equal(nearestLocation(WORLD.spawn),null); });
check('All boundaries and the pond/buildings block the character', () => {
  for (const point of [{x:0,y:90},{x:480,y:90},{x:240,y:0},{x:240,y:286}]) assert.ok(!isWalkable(point));
  for (const rect of obstacles) assert.ok(!isWalkable({x:rect.x+rect.width/2,y:rect.y+rect.height/2}));
});
check('Diagonal input is normalized and opposing keys cancel', () => {
  const diagonal=movePlayer(WORLD.spawn,new Set(['right','down']),.03);
  const straight=movePlayer(WORLD.spawn,new Set(['right']),.03);
  assert.ok(Math.abs(Math.hypot(diagonal.x-WORLD.spawn.x,diagonal.y-WORLD.spawn.y)-(straight.x-WORLD.spawn.x))<1e-8);
  assert.deepEqual(movePlayer(WORLD.spawn,new Set(['left','right']),.03),WORLD.spawn);
});
check('30 fps and 60 fps cover the same distance in free space', () => {
  let slow={x:200,y:150},fast={...slow};
  for(let i=0;i<15;i++)slow=movePlayer(slow,new Set(['right']),1/30);
  for(let i=0;i<30;i++)fast=movePlayer(fast,new Set(['right']),1/60);
  assert.ok(Math.abs(slow.x-fast.x)<1e-7);
});
check('Delayed frames cannot teleport through an obstacle', () => {
  const before={x:150,y:150};const after=movePlayer(before,new Set(['right']),20);
  assert.ok(after.x-before.x<=WORLD.speed*.05+.001);assert.ok(isWalkable(after));
  let boundary={x:150,y:226};for(let i=0;i<50;i++)boundary=movePlayer(boundary,new Set(['left']),.05);
  assert.ok(boundary.x>=148);assert.ok(isWalkable(boundary));
});
check('Empty input keeps the exact position', () => { const p={x:220,y:150};assert.equal(movePlayer(p,new Set(),.02),p); });
check('All five locations have walkable interaction approaches reachable from spawn', () => {
  const queue=[WORLD.spawn],seen=new Set(),found=new Set();
  for(let i=0;i<queue.length;i++){
    const p=queue[i],key=`${p.x},${p.y}`;if(seen.has(key))continue;seen.add(key);
    const location=nearestLocation(p);if(location)found.add(location.id);
    for(const delta of [[4,0],[-4,0],[0,4],[0,-4]]){const next={x:p.x+delta[0],y:p.y+delta[1]};if(isWalkable(next)&&!seen.has(`${next.x},${next.y}`))queue.push(next);}
  }
  assert.equal(found.size,5,`Reachable locations: ${[...found].join(',')}`);
  for(const location of locations)assert.ok(found.has(location.id));
});
console.log(JSON.stringify({checks:count,environment:'Node.js 24 pure movement and reachability tests'}));
