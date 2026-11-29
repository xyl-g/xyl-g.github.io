export const SITE = {
  title: 'xyl · 观测与行记',
  shortTitle: 'xyl',
  author: 'xyl',
  handle: 'xyl-g',
  description: '记录光影、山野徒步、装备折腾与独立开发。',
  tagline: '在天光、山脊与代码之间做长期记录。',
  location: 'Earth / On the Trail',
  githubUrl: 'https://github.com/xyl-g',
} as const;

/**
 * 图床统一配置
 *
 * 1. 起步方案（独立 GitHub 图床仓库）：
 *    新建公开仓库 `xyl-g/media` 并开启 GitHub Pages 后，
 *    将下方 `baseUrl` 改为 `'/media'`（同域子路径）即可。
 * 2. 长期方案（Cloudflare R2 / 对象存储）：
 *    只需把 `baseUrl` 改为你的 R2 公开域名，所有 `media://...` 链接会自动生效。
 */
export const MEDIA_CONFIG = {
  provider: 'github-pages' as 'github-pages' | 'cloudflare-r2',
  baseUrl: '/media',
} as const;

export function resolveMediaUrl(src?: string): string {
  if (!src) return '';
  if (src.startsWith('media://')) {
    const cleanPath = src.replace(/^media:\/\//, '').replace(/^\/+/, '');
    const cleanBase = MEDIA_CONFIG.baseUrl.replace(/\/+$/, '');
    return `${cleanBase}/${cleanPath}`;
  }
  return src;
}
