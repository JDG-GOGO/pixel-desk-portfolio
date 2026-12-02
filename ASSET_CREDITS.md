# 资源与参考

## 实际使用

| 内容 | 来源与本地位置 | 使用方式 |
| --- | --- | --- |
| 游戏机外观 | 本项目 `src/components/GameConsole.tsx`、`src/styles/main.css` | 自行编写 CSS 机身、按键和光影；没有复制参考项目的源码或商标 |
| 像素地图、角色与头像 | 本项目 `src/components/PixelWorld.tsx` | 代码绘制的原创 SVG 静态占位图 |
| 项目占位配图 | 本项目 `src/components/ProjectArtwork.tsx`、样式文件 | 自绘窗口、图表和卡带装饰，已标为配图待补充；不代表真实项目 |
| 网站图标 | 本项目 `public/favicon.svg` | 自绘 SVG |
| 界面图标 | [Lucide](https://lucide.dev/)、npm `lucide-react`，版本见 `package-lock.json` | 按需打包；许可见安装包 `node_modules/lucide-react/LICENSE`（ISC） |
| 正文字体 | 系统自带字体回退栈 | 无外部字体下载 |

React、React DOM、Vite、TypeScript 及相应插件、类型包版本锁定在 `package-lock.json`；各包许可保留在依赖中。

## 视觉与方法参考

- [Martin Gauer](https://martingauer.com/)：游戏机屏幕、外壳、按键的构成关系。
- [Peter Oravec](https://peteroravec.com/)：像素世界与快速信息入口并存的思路；本阶段仅为静态场景。
- [Bruno Simon](https://bruno-simon.com/)：后续探索交互方向；本阶段未引入其代码、模型或交互系统。
- 上级目录 `个人网站制作教程.html`：结构、排版、动效主次与上线方法参考，仅作开发存档。

未使用教程截图、他人头像、地图、项目成果、音频、第三方模型或贴图。React Bits、Poly Haven、Sketchfab 等候选资源尚未集成。

后续引入素材时，在此补充作者、原始链接、许可、版本或下载日期、本地路径、修改情况和必要署名。
