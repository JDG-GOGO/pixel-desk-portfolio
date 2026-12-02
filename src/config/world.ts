export type SectionId = 'about' | 'skills' | 'projects' | 'experience' | 'contact';
export type Direction = 'up' | 'down' | 'left' | 'right';
export type Position = { x: number; y: number };
export type Rect = Position & { width: number; height: number };

// Coordinates describe the character's feet in the same 480 × 286 SVG world.
export const WORLD = { width: 480, height: 286, speed: 92, radius: 6, interactionRadius: 42, spawn: { x: 240, y: 171 } };
export const locations: { id: SectionId; label: string; subtitle: string; x: number; y: number; labelX: number; labelY: number }[] = [
  { id: 'about', label: '关于我', subtitle: '人物档案站', x: 101, y: 118, labelX: 99, labelY: 38 },
  { id: 'skills', label: '技能', subtitle: '工具台', x: 329, y: 128, labelX: 329, labelY: 66 },
  { id: 'projects', label: '项目', subtitle: '作品展示柜', x: 369, y: 230, labelX: 369, labelY: 166 },
  { id: 'experience', label: '经历', subtitle: '时间档案', x: 282, y: 81, labelX: 281, labelY: 28 },
  { id: 'contact', label: '联系', subtitle: '通信站', x: 416, y: 135, labelX: 415, labelY: 74 },
];

// Major scenery is solid. Paths and all five interaction points stay connected.
export const obstacles: Rect[] = [
  { x: 65, y: 33, width: 72, height: 77 },
  { x: 297, y: 76, width: 64, height: 43 },
  { x: 335, y: 173, width: 68, height: 46 },
  { x: 263, y: 31, width: 39, height: 41 },
  { x: 394, y: 77, width: 45, height: 48 },
  { x: 9, y: 191, width: 133, height: 72 },
  { x: 17, y: 28, width: 41, height: 41 },
  { x: 136, y: 29, width: 41, height: 41 },
  { x: 434, y: 48, width: 42, height: 42 },
  { x: 162, y: 199, width: 31, height: 34 },
  { x: 430, y: 238, width: 43, height: 44 },
  { x: 349, y: 24, width: 31, height: 32 },
];
