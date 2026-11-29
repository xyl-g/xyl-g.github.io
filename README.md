# xyl · 观测与行记（xyl-g.github.io）

基于 **Astro 5** 构建的个人主页与长期记录站点，支持浅色（晨雾暖纸）/ 暗色（暗房暮色）主题切换与玻璃拟态（Glassmorphism）质感，通过 GitHub Actions 自动部署至 GitHub Pages。

## 核心模块

- **首页（`/`）**：个人简介、统计概览、**FireSky（朝晚霞观测台）** 重点项目卡片、最新笔记与徒步/装备入口。
- **记录与摄影笔记（`/notes`）**：基于 Astro Content Collections 的 Markdown 写作，支持分类筛选、EXIF 拍摄参数卡片、图集展示与键盘/点击灯箱预览。
- **徒步记录（`/hikes`）**：记录路线里程、累计爬升、耗时与心得，自动关联装备库物品并汇总背负总重，内置纯前端 **GPX 轨迹地图 + 交互海拔剖面图**（随浅/暗主题自动切换底图，离线时自动回退至 SVG 轨迹）。
- **装备库（`/gear`）**：结构化 JSON 装备清单，支持按使用场景/分类筛选，并内置「模拟打包计重」模式实时计算出行总重。

## 本地预览与上线

```bash
# 1. 安装依赖并本地预览
npm install
npm run dev

# 2. 验证生产构建
npm run build

# 3. 推送到 GitHub 触发自动部署
git add .
git commit -m "feat: initialize Astro personal site"
git push -u origin main
```

**开启 GitHub Pages 自动部署（仅首次需要）**：
1. 打开仓库的 **Settings → Pages**。
2. 在 **Build and deployment → Source** 中选择 **GitHub Actions**。
3. 之后每次推送到 `main` 分支，`.github/workflows/deploy.yml` 会自动构建并发布站点。

## 日常内容维护

- **新增笔记 / 摄影记录**：在 `src/content/notes/` 下新建 `.md` 文件，参考 `alpenglow-chase-autumn.md` 填写 Frontmatter（含可选 `exif` 与 `gallery`）。
- **新增徒步记录**：
  1. 将导出的轨迹放到 `public/gpx/你的路线.gpx`。
  2. 在 `src/content/hikes/` 下新建 `.md` 文件，填入 `gpxFile: "/gpx/你的路线.gpx"` 与本次携带的 `gearIds`（对应 `src/data/gear.json` 中的 `id`）。
- **维护装备库**：直接编辑 `src/data/gear.json`，新增或修改每件装备的重量（`weightG`，单位克）、分类与场景标签。
- **修改个人资料与项目**：编辑 `src/lib/site.ts` 与 `src/data/projects.ts`。

## 图床工作流（预留平滑迁移）

所有图片路径均通过 `src/lib/site.ts` 中的 `MEDIA_CONFIG.baseUrl` 与 `resolveMediaUrl()` 统一解析：

1. **起步方案（独立 GitHub 图床仓库）**：
   - 在同一 GitHub 账号下新建公开仓库 `media`（开启 GitHub Pages 后访问路径为同域 `/media/...`）。
   - 将压缩后的 WebP 摄影图按年份放入该仓库（例如 `2026/sunset-01.webp`）。
   - 在本主站文章的 `cover` 或 `gallery.src` 中直接写 `media://2026/sunset-01.webp`。
2. **长期方案（切换 Cloudflare R2 / 对象存储）**：
   - 以后图片体积增大时，只需把 `src/lib/site.ts` 中的 `MEDIA_CONFIG.baseUrl` 改成你的 R2 公开域名，所有 `media://...` 链接会自动切换，无需修改任何文章。
