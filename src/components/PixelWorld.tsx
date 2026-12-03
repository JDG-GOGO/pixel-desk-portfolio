import { memo, useId } from 'react';
import { locations } from '../config/world';
import type { Direction, SectionId } from '../config/world';

export function PixelPerson({ x = 0, y = 0, scale = 1, frame = 0, facing = 'down', walking = false }: {
  x?: number; y?: number; scale?: number; frame?: number; facing?: Direction; walking?: boolean;
}) {
  const stride = walking ? [0, 1, 0, -1][frame % 4] : 0;
  const side = facing === 'left' || facing === 'right';
  return <g transform={`translate(${x} ${y}) scale(${scale})`} data-facing={facing}>
    {side ? <g transform={facing === 'left' ? 'translate(20 0) scale(-1 1)' : undefined}>
      <path fill="#ecc59e" d="M7 4h9v5h3v4h-3v3H7z" />
      <path fill="#263c31" d="M5 0h10v3h3v4H9v6H5zM13 8h2v3h-2z" />
      <path fill="#e4e8c6" d="M6 16h9v11H6z" />
      <path fill="#54794f" d="M4 17h4v9H4zM8 16h6v3H8z" />
      <path fill="#ecc59e" d={`M${11 + stride} 19h4v7h-4z`} />
      <path fill="#263c31" d={`M${6 - stride * 2} 26h4v6h6v2H${6 - stride * 2}zM${11 + stride * 2} 26h4v4h3v3h-7z`} />
    </g> : <>
      <path fill="#ecc59e" d="M4 5h12v11H4z" />
      <path fill="#263c31" d={facing === 'up' ? 'M4 0h12v3h3v10h-3v3H4v-3H1V3h3z' : 'M4 0h12v3H1v9h3V6h12v6h3V3h-3z'} />
      {facing === 'down' && <path fill="#2c493b" d="M6 8h2v3H6zM12 8h2v3h-2z" />}
      <path fill="#e4e8c6" d="M5 16h10v11H5z" />
      <path fill="#ecc59e" d={`M1 ${17 + stride}h4v7H1zM15 ${17 - stride}h4v7h-4z`} />
      {facing === 'up' ? <><path fill="#36553c" d="M5 17h10v10H5z" /><path fill="#6e925d" d="M7 18h6v6H7z" /><path fill="#c2cc99" d="M8 23h4v2H8z" /></> : <path fill="#668b60" d="M5 17h3v9H5zM12 17h3v9h-3z" />}
      <path fill="#263c31" d={`M5 26h4v${5 + stride}H2v-3h3zM11 26h4v${5 - stride}h3v2h-7z`} />
    </>}
  </g>;
}

function Tree({ x, y, small = false }: { x: number; y: number; small?: boolean }) {
  return <g transform={`translate(${x} ${y}) scale(${small ? 0.7 : 1})`}>
    <path d="M2 36h32v5H2zM8 41h23v3H8z" fill="#354e3033" />
    <path d="M13 26h8v17h-8z" fill="#796c43" /><path d="M14 31h3v10h-3z" fill="#ab975a" />
    <path d="M8 0h18v6h7v7h5v15h-6v7H3v-7h-6V13h5V6h10z" fill="#31573e" />
    <path d="M9 4h15v6h7v12h-7v5H3V15h6z" fill="#597c4a" />
    <path d="M12 8h9v5h-9zM4 18h9v5H4zM22 17h7v5h-7z" fill="#8eac67" />
    <path d="M0 25h7v4h18v-4h7v6H3v-3H0z" fill="#426b40" />
  </g>;
}

function PixelWorld({ showPlayer = true, activeLocation = null, animated = false }: {
  showPlayer?: boolean; activeLocation?: SectionId | null; animated?: boolean;
}) {
  const id = useId().replace(/:/g, '');
  const placeClass = (place: SectionId) => `world-place${activeLocation === place ? ' is-nearby' : ''}`;
  return <svg className={`pixel-world${animated ? ' world-is-animated' : ''}`} viewBox="0 0 480 286" role="img" aria-label="原创像素地图：人物小屋、技能工具台、作品展示柜、时间档案与通信站。" shapeRendering="crispEdges">
    <defs>
      <pattern id={`${id}-grass`} width="32" height="24" patternUnits="userSpaceOnUse"><rect width="32" height="24" fill="#7e9a60" /><path d="M4 6h3v2H4zM22 18h4v2h-4z" fill="#8ca96b" /><path d="M16 3v3h3V4M7 19v-3h3v3" fill="none" stroke="#6d8c52" strokeWidth="1" /></pattern>
      <pattern id={`${id}-paving`} width="24" height="16" patternUnits="userSpaceOnUse"><rect width="24" height="16" fill="#c9c797" /><path d="M0 15h24M0 7h24M12 0v7M5 8v7" fill="none" stroke="#a9ad7e" strokeWidth="1" opacity=".42" /><path d="M1 1h9M14 9h8" stroke="#ded8aa" strokeWidth="1" opacity=".65" /></pattern>
    </defs>
    <rect width="480" height="286" fill={`url(#${id}-grass)`} />
    <path d="M0 0h480v25H0zM0 25h18v261H0zM465 25h15v261h-15z" fill="#66864f" opacity=".65" />
    <path d="M182 42h21v17h-21zM283 248h34v18h-34zM151 250h45v19h-45zM384 26h39v18h-39z" fill="#719157" />
    <path d="M0 135h480v40H0zM220 45h40v241h-40zM70 80h170v32H70zM240 210h180v32H240z" fill={`url(#${id}-paving)`} />
    <g fill="#d7d0a0" stroke="#9da77a" strokeWidth="1"><path d="M89 111h23v10H89zM308 122h26v9h-26zM271 75h22v9h-22zM356 222h27v9h-27zM404 129h22v9h-22z" /></g>
    <g fill="#e1d8a3"><path d="M182 107h4v4h-4zM284 188h4v4h-4zM304 195h4v4h-4zM448 176h3v3h-3z" /></g>
    <g fill="#b67e55"><path d="M181 104h3v3h-3zM283 185h3v3h-3zM447 173h3v3h-3z" /></g>
    <g fill="#526d4438"><path d="M69 101h72v11H69zM301 112h63v10h-63zM339 209h67v13h-67zM267 65h38v9h-38zM399 119h43v10h-43z" /></g>
    <path d="M18 191h100v7h16v12h8v51H20v-8H9v-49h9z" fill="#b0b787" />
    <path d="M20 194h97v7h16v12h6v45H22v-8H12v-46h8z" fill="#3f6958" />
    <path d="M25 201h87v7h16v44H25v-9H18v-30h7z" fill="#679985" />
    <path d="M28 230h65v16H28zM93 218h28v26H93z" fill="#578773" opacity=".6" />
    <g className="water-ripple"><path d="M36 215h24v2H36zM93 234h22v2H93z" fill="#b4ccb0" /></g>
    <g className="water-ripple water-ripple-delayed"><path d="M48 244h17v2H48zM81 209h12v2H81z" fill="#a4c4a7" /></g>
    <path d="M96 224h14v5H96zM102 224v3h-6" fill="#c7ca91" />
    <g className="pond-reeds" fill="#426c44"><path d="M23 193v-10h2v10zM27 194v-7h2v7zM118 259v-9h2v9zM122 260v-13h2v13z" /></g>
    <Tree x={22} y={29} /><Tree x={141} y={30} /><Tree x={443} y={50} />
    <Tree x={169} y={199} small /><Tree x={436} y={239} /><Tree x={355} y={24} small />
    <g className={placeClass('about')} transform="translate(67 28)">
      <path d="M4 32h62v49H4z" fill="#d9c9a0" /><path d="M58 38h8v43h-8zM4 76h54v5H4z" fill="#bcad80" />
      <path d="M48 10h9v19h-9z" fill="#8a6545" />
      <path d="M-4 29h8v-8h8v-8h8V5h29v8h8v8h8v8h8v10H-4z" fill="#a85f42" />
      <path className="place-trim" d="M10 25h47v5H10zM20 15h27v5H20z" fill="#d58e5c" />
      <path d="M-4 36h77v4H-4z" fill="#804f38" />
      <path d="M27 51h17v30H27zM10 47h12v16H10zM48 47h12v16H48z" fill="#37543e" />
      <path d="M13 49h7v10h-7zM51 49h7v10h-7z" fill="#bdd19a" />
      <path d="M16 49v10M54 49v10" stroke="#647c50" strokeWidth="2" />
      <path d="M39 65h2v3h-2z" fill="#d8bf75" /><path d="M9 64h14v3H9zM47 64h14v3H47z" fill="#a58a59" />
    </g>
    <g className={placeClass('skills')} transform="translate(301 73)">
      <path d="M1-3h54v23H1z" fill="#536e58" /><path d="M4 0h48v17H4z" fill="#779278" />
      <g fill="#c3cba5"><path d="M9 3h3v3H9zM20 3h3v3h-3zM31 3h3v3h-3zM42 3h3v3h-3z" /></g>
      <path d="M12 5h4v11h-4zM8 5h12v4H8z" fill="#dfc38a" />
      <path d="M30 3h4v6h5v5h-5v4h-4z" fill="#cfdbbd" /><path d="M44 10h4v8h-4z" fill="#c98756" />
      <path d="M-2 19h61v9H-2zM5 28h7v19H5zM45 28h7v19h-7z" fill="#6c6041" />
      <path className="place-trim" d="M-2 19h61v4H-2z" fill="#c3a373" /><path d="M13 32h31v8H13z" fill="#988255" />
    </g>
    <g className={placeClass('projects')} transform="translate(338 172)">
      <path d="M0 0h62v44H0z" fill="#304f44" /><path className="place-trim" d="M0 0h62v4H0z" fill="#8bb39a" />
      <path d="M4 6h54v29H4z" fill="#b2c7a0" /><path d="M7 10h14v21H7zM25 10h14v21H25zM43 10h12v21H43z" fill="#466e56" />
      <path d="M10 13h8v14h-8z" fill="#d0a274" /><path d="M28 13h8v14h-8z" fill="#d5cd94" /><path d="M46 13h6v14h-6z" fill="#8eb09c" />
      <path d="M10 15h8v3h-8zM28 15h8v3h-8zM46 15h6v3h-6z" fill="#edf0ce" />
      <path d="M5 44h8v8H5zM49 44h8v8h-8z" fill="#73684a" /><path d="M5 39h52v2H5z" fill="#77936b" />
    </g>
    <g className={placeClass('experience')} transform="translate(264 32)">
      <path className="place-trim" d="M5 0h25v7h7v32H0V7h5z" fill="#c6b077" /><path d="M6 8h24v24H6z" fill="#3b5941" />
      <path d="M17 10h3v3h-3zM8 19h3v3H8zM26 19h3v3h-3zM17 28h3v3h-3z" fill="#8fa571" />
      <path d="M17 12h3v10h8v3H17z" fill="#ede2b3" /><path d="M3 36h31v4H3z" fill="#8c8159" />
    </g>
    <g className={placeClass('contact')} transform="translate(391 78)">
      <path d="M21 27h7v24h-7z" fill="#6c6949" /><path d="M24 29h2v20h-2z" fill="#9f9164" />
      <path className="place-trim" d="M5 0h39v27H5z" fill="#d9d9ac" /><path d="M8 4h33v18H8z" fill="#e4e3bf" />
      <path d="M7 3l17 13L42 3M8 23l12-9M41 23L29 14" fill="none" stroke="#8c986c" strokeWidth="2" />
      <g className="mail-flag"><path d="M43 1h3v17h-3z" fill="#7a704a" /><path d="M46 1h8v6h-8z" fill="#bc7751" /></g>
    </g>
    {locations.map(location => <g key={location.id} className={`location-marker${activeLocation === location.id ? ' is-nearby' : ''}`} transform={`translate(${location.x} ${location.y})`} aria-hidden="true"><path d="M-14-2v-5h6M8-7h6v5M14 3v5H8M-8 8h-6V3" fill="none" stroke="#f1d994" strokeWidth="2" /><path d="M-10 3h20v3h-20z" fill="#f1d994" opacity=".35" /></g>)}
    {showPlayer && <><path d="M229 164h23v4h-23z" fill="#30492f44" /><PixelPerson x={229} y={133} /></>}
  </svg>;
}

export default memo(PixelWorld);
