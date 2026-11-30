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
  image: string;
  imageAlt: string;
  visualBadge: string;
  visualTitle: string;
  visualDesc: string;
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
    image: '/images/cover-alpenglow.svg',
    imageAlt: 'FireSky 朝晚霞观测示意',
    visualBadge: '进入观测台 ↗',
    visualTitle: 'ALPENGLOW ENGINE',
    visualDesc: '云层分层 · 太阳高度角 · 端侧预报',
    accent: 'sunset',
  },
  {
    id: 'nikon-pill',
    name: 'Nikon-Pill',
    subtitle: 'Native Desktop Firmware Patch Builder',
    status: '开源桌面工具',
    description:
      '面向 Nikon Z8 的原生桌面固件补丁构建工具。以 Rust 核心驱动，分别提供 macOS（SwiftUI）与 Windows（WinUI 3）原生界面，一站式整合 NikonFirmwarePatch 与 Fenestra 补丁流程，告别繁琐的命令行脚本。',
    highlights: [
      'Rust 核心引擎 + SwiftUI（macOS）/ WinUI 3（Windows）双端原生界面',
      '支持 NikonFirmwarePatch（NFP）与 Fenestra 固件补丁构建流程',
      '打包内置所需发布资源并支持应用内更新，交互简洁克制',
    ],
    stack: ['Rust', 'SwiftUI', 'WinUI 3', 'Nikon Z8'],
    repoUrl: 'https://github.com/xyl-g/Nikon-Pill',
    image: '/images/cover-nikon-pill.svg',
    imageAlt: 'Nikon-Pill 固件补丁工具示意',
    visualBadge: '查看仓库 ↗',
    visualTitle: 'FIRMWARE PATCH BUILDER',
    visualDesc: 'Rust Core · SwiftUI · WinUI 3 · Z8',
    accent: 'sky',
  },
];
