# 生生 · 微光

静态设计展示页。首页的蓝釉常用服务支持触屏横滑、鼠标拖动和键盘浏览。颜色情绪版展示云白、暖光与天光如何叠加。

## 本地浏览

用浏览器打开根目录的 `index.html` 即可。下载按钮提供包含独立 HTML 的离线包。

## GitHub Pages

将根目录的内容提交到目标分支，在仓库 **Settings → Pages** 选择 **Deploy from a branch**，指定该分支和 **/ (root)**。无需构建、数据库或后端。

## 文件

- `index.html`、`style.css` 与 `app.js` 分别负责内容、布局与交互。
- `assets/` 包含本地图标、图像、字体和许可说明。
- `frames/` 包含 Figma 导出的界面稿。
- `shengsheng-web.zip` 是可独立传阅的离线包。
- `.nojekyll` 让 GitHub Pages 直接提供仓库内的文件。

页面资源均使用相对路径，支持仓库子路径。文中外部参考链接仅在点击时打开。
