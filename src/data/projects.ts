export interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  status: string;
  description: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  accent: 'sunset' | 'alpine' | 'sky';
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'firesky',
    name: 'FireSky · 朝晚霞观测台',
    subtitle: 'Sunrise & Sunset Glow Forecast',
    status: '在线可用 · 持续迭代',
    description:
      '面向风光摄影与追光爱好者的朝晚霞（火烧云）预测工具。基于云层高度、大气通透度与太阳高度角构建评分模型，帮助判断每一次日出日落是否值得扛起相机出门。',
    highlights: [
      'Rust 编写核心朝晚霞评分与气象计算引擎',
      '支持跨平台移动端（iOS / Android）端侧单点预报计算',
      '结合光影时段与云量分布给出直观观测建议',
    ],
    stack: ['Rust', 'iOS', 'Android', 'Meteorology'],
    liveUrl: 'https://xyl-g.github.io/FireSky/',
    repoUrl: 'https://github.com/xyl-g',
    accent: 'sunset',
  },
];
