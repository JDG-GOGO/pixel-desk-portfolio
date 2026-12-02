export function PixelPerson({ x = 0, y = 0, scale = 1, frame = 0 }: { x?: number; y?: number; scale?: number; frame?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path fill="#263c31" d="M4 0h12v3H1v9h3V6h12v6h3V3h-3z" />
    <path fill="#ecc59e" d="M4 5h12v11H4zM1 16h4v8H1zM15 16h4v8h-4z" />
    <path fill="#2c493b" d="M6 8h2v3H6zM12 8h2v3h-2z" />
    <path fill="#e4e8c6" d="M5 16h10v11H5z" />
    <path fill="#668b60" d="M5 17h3v9H5zM12 17h3v9h-3z" />
    <path fill="#263c31" d={frame % 2 ? 'M5 26h4v4H1v-3h4zM11 26h4v5h4v3h-8z' : 'M5 26h4v6H3v-3h2zM11 26h4v3h2v3h-6z'} />
  </g>;
}

function Tree({ x, y, small = false }: { x: number; y: number; small?: boolean }) {
  return <g transform={`translate(${x} ${y}) scale(${small ? 0.7 : 1})`}>
    <path d="M13 26h8v17h-8z" fill="#837d4c" />
    <path d="M8 0h18v6h7v7h5v15h-6v7H3v-7h-6V13h5V6h10z" fill="#31573e" />
    <path d="M9 4h15v6h7v12h-7v5H3V15h6z" fill="#597c4a" />
    <path d="M12 8h9v5h-9zM4 18h9v5H4z" fill="#85a563" />
  </g>;
}

export default function PixelWorld({ showPlayer = true }: { showPlayer?: boolean }) {
  return <svg className="pixel-world" viewBox="0 0 480 286" role="img" aria-label="原创静态像素地图：小屋、工具台、项目展示柜、时间档案与通信站，中央站着像素角色。" shapeRendering="crispEdges">
    <rect width="480" height="286" fill="#77945b" />
    <path d="M0 0h480v38H0z" fill="#66874f" />
    {Array.from({ length: 80 }, (_, i) => <path key={i} d={`M${(i * 79 + 11) % 475} ${(i * 43 + 21) % 278}h3v2h-3z`} fill={i % 3 ? '#88a566' : '#587e4c'} />)}
    <path d="M0 135h480v40H0zM220 45h40v241h-40zM70 80h170v32H70zM240 210h180v32H240z" fill="#c4c493" />
    <path d="M0 139h220M260 139h220M224 175v111M260 175v35" stroke="#d8d3a2" strokeWidth="3" strokeDasharray="7 13" />
    <path d="M18 191h100v7h16v12h8v51H20v-8H9v-49h9z" fill="#496e5c" />
    <path d="M23 199h90v7h15v47H24v-9H16v-31h7z" fill="#6d9c86" />
    <path d="M36 215h24v3H36zM93 234h22v3H93zM48 243h17v3H48z" fill="#adc7a3" />
    <path d="M95 224h16v6H95z" fill="#c9cba0" />
    <Tree x={22} y={29} /><Tree x={141} y={30} /><Tree x={443} y={50} />
    <Tree x={169} y={199} small /><Tree x={436} y={239} /><Tree x={355} y={24} small />
    <g transform="translate(67 28)">
      <path d="M4 32h62v49H4z" fill="#d5c7a0" /><path d="M-4 29h8v-8h8v-8h8V5h29v8h8v8h8v8h8v10H-4z" fill="#b16f49" />
      <path d="M10 25h47v5H10zM20 15h27v5H20z" fill="#d28d58" />
      <path d="M27 51h17v30H27zM10 47h12v16H10zM48 47h12v16H48z" fill="#3d5a43" /><path d="M14 50h5v9h-5zM52 50h5v9h-5z" fill="#a6bf8a" />
    </g>
    <g transform="translate(301 73)"><path d="M0 8h57v12H0zM5 20h7v27H5zM45 20h7v27h-7z" fill="#665d3e" /><path d="M3 5h51v10H3z" fill="#ac9467" /><path d="M12-3h7v13h-7zM8-5h15v6H8zM34 0h7v12h-7zM30-4h15v6H30z" fill="#d8cda2" /></g>
    <g transform="translate(338 172)"><path d="M0 0h62v44H0z" fill="#344f3c" /><path d="M4 4h54v31H4z" fill="#aec58b" /><path d="M10 10h12v19H10zM26 10h12v19H26zM42 10h10v19H42z" fill="#4e7350" /><path d="M5 44h8v8H5zM49 44h8v8h-8z" fill="#7b714a" /></g>
    <g transform="translate(264 32)"><path d="M5 0h25v7h7v32H0V7h5z" fill="#d5c8a0" /><path d="M6 8h24v24H6z" fill="#445d43" /><path d="M17 12h3v10h8v3H17z" fill="#cbd6ac" /></g>
    <g transform="translate(391 78)"><path d="M5 0h39v27H5z" fill="#d5c8a0" /><path d="M5 1l19 14L44 1" fill="none" stroke="#7a845b" strokeWidth="3" /><path d="M21 27h7v24h-7z" fill="#6c6949" /></g>
    <g fill="#e6ddad"><path d="M167 114h4v4h-4zM179 105h4v4h-4zM282 183h4v4h-4zM304 194h4v4h-4z" /></g>
    {showPlayer && <><PixelPerson x={229} y={123} scale={1.25} /><path d="M227 167h28v4h-28z" fill="#9a9e73" /></>}
    <g fill="#d5d6a2"><path d="M17 101h29v5H17zM410 250h20v5h-20z" /></g>
  </svg>;
}
