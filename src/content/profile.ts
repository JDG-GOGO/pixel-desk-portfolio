export type Project = {
  id: string;
  title: string;
  category: string;
  summary: string;
  theme: 'mint' | 'sand' | 'slate';
  tags: string[];
  date: string;
  role: string;
  image: string | null;
  background: string;
  contribution: string;
  solution: string;
  result: string;
  repository: string | null;
  demo: string | null;
};

// 个人资料统一维护入口。null 表示尚未提供，不生成虚假链接。
// resumeUrl 指向已放入 public/ 的真实 PDF 后，简历下载入口才会启用。
export const profile = {
  name: '丁彭飞',
  role: '求职方向待填写',
  location: '所在城市待填写',
  introduction: '个人介绍待填写。这里将介绍我的背景、关注方向与求职意向，帮助你了解我是谁，以及我希望参与怎样的工作。',
  tagline: '一句话介绍待填写',
  availability: '求职状态待填写',
  resumeUrl: null as string | null,
  lastUpdated: '2026.12.02',
  skills: [
    { category: '专业能力', subtitle: '我能解决什么问题', items: ['技能名称待填写', '应用场景待补充'], description: '待补充实际使用过的技能，以及对应项目中的应用。' },
    { category: '工具与技术', subtitle: '把想法变成作品的工具', items: ['技术栈待填写', '使用说明待补充'], description: '待补充常用工具、技术栈与有事实依据的熟悉程度。' },
    { category: '协作与表达', subtitle: '让工作顺畅发生', items: ['协作能力待填写', '实践案例待补充'], description: '待补充沟通、协作方式及可以佐证的真实经历。' },
  ],
  projects: [
    { id: 'featured', title: '代表项目待补充', category: '代表作品', summary: '这里将展示最能代表个人能力的作品，以及它解决的具体问题。', theme: 'mint', tags: ['项目类型待填写', '技术待填写'] },
    { id: 'practice', title: '实践项目待补充', category: '实践记录', summary: '这里将记录一次从需求、方案到落地的完整实践。', theme: 'sand', tags: ['项目类型待填写', '技术待填写'] },
    { id: 'exploration', title: '探索项目待补充', category: '创意探索', summary: '这里将放置一次围绕新想法、新工具或新方向的探索。', theme: 'slate', tags: ['项目类型待填写', '技术待填写'] },
  ].map(project => ({
    ...project,
    date: '项目时间待填写', role: '本人角色待填写', image: null,
    background: '项目背景待补充。请说明真实的需求、面向的用户，以及需要解决的问题。',
    contribution: '个人贡献待补充。请明确本人负责的部分、承担的职责和具体产出。',
    solution: '技术方案待补充。请说明采用的工具或技术、关键实现，以及遇到的难点与取舍。',
    result: '项目成果待补充。请提供真实截图、演示或可以核实的结果，暂无数据时不填写虚构指标。',
    repository: null, demo: null,
  })) as Project[],
  experience: [
    { type: '工作 / 实习', date: '时间待填写', organization: '机构名称待填写', role: '岗位与职责待填写', description: '待补充工作或实习期间的职责、参与事项与真实产出。' },
    { type: '教育经历', date: '时间待填写', organization: '学校名称待填写', role: '专业与学历待填写', description: '待补充教育背景、学习方向及与求职相关的实践经历。' },
  ],
  contacts: [
    { label: '邮箱', value: 'dpengfei948@gmail.com', href: 'mailto:dpengfei948@gmail.com' as string | null },
    { label: 'GitHub', value: '待补充', href: null as string | null },
    { label: '微信', value: '待补充', href: null as string | null },
  ],
};
