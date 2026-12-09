// 站点数据：左侧菜单 -> 列表 -> 详情
const SITE = {
  menus: [
    {
      id: "about",
      icon: "👤",
      label: "简介",
      items: [
        {
          title: "关于我",
          desc: "Android 开发工程师，常驻重庆",
          body: `
            <p>Android 开发工程师，主要方向是平板 / 手机通用导航框架与浏览器应用。</p>
            <h3>技术栈</h3>
            <ul>
              <li>Kotlin / Java，MVVM + DataBinding</li>
              <li>Fragment 导航框架设计与打磨</li>
              <li>GeckoView / Chromium（Cromite）定制</li>
              <li>Gradle、AGP 8.x 构建体系</li>
            </ul>
          `
        },
        {
          title: "联系方式",
          desc: "GitHub 主页",
          body: `
            <p>这是我的 GitHub Pages 主页：qingpeiyu.github.io</p>
            <p>代码仓库都在 GitHub 上，欢迎交流。</p>
          `
        }
      ]
    },
    {
      id: "projects",
      icon: "🚀",
      label: "项目",
      items: [
        {
          title: "AndroidPadNaviDemo",
          desc: "平板 / 手机通用 Fragment 导航框架",
          body: `
            <p>以 FragmentStackManager 为核心的导航框架，支持平板与手机双形态。</p>
            <h3>核心特性</h3>
            <ul>
              <li>5 种启动模式</li>
              <li>navigateForResult 页面间结果回传</li>
              <li>emit 事件系统与事件生命周期管理</li>
              <li>进程恢复（Process Death）支持</li>
            </ul>
            <h3>技术要点</h3>
            <ul>
              <li>Kotlin + MVVM + DataBinding</li>
              <li>Gradle / AGP 8.5.2</li>
              <li>abiFilters 仅 arm64-v8a</li>
            </ul>
          `
        },
        {
          title: "轻舟浏览器",
          desc: "主版本基于 GeckoView",
          body: `
            <p>轻舟浏览器主版本，基于 GeckoView 内核。</p>
            <h3>特色交互</h3>
            <ul>
              <li>资源识别与播放 / 下载</li>
              <li>下载前弹出可编辑文件名（识别值作默认）</li>
              <li>下载列表长按才显示删除入口</li>
              <li>按实际站点 DOM 修正资源识别</li>
            </ul>
          `
        },
        {
          title: "轻舟极速版",
          desc: "从 Cromite 源码自行编译，Chromium 内核",
          body: `
            <p>轻舟极速版，从 Cromite 源码自行编译，包名 com.peer.lightboat.chromium。</p>
            <h3>构建方式</h3>
            <ul>
              <li>Docker 容器内构建，Chromium 147（Cromite）镜像</li>
              <li>界面沿用轻舟风格（品牌色 #5046E5）</li>
            </ul>
          `
        }
      ]
    },
    {
      id: "links",
      icon: "🔗",
      label: "链接",
      items: [
        {
          title: "GitHub",
          desc: "github.com/qingpeiyu",
          body: `
            <p>我的 GitHub：<a href="https://github.com/qingpeiyu" target="_blank">github.com/qingpeiyu</a></p>
            <p>本站也部署在 GitHub Pages 上，源码即仓库本身。</p>
          `
        },
        {
          title: "本站说明",
          desc: "Jekyll 构建，GitHub Pages 托管",
          body: `
            <p>本站使用 Jekyll 构建，本地预览命令：</p>
            <ul>
              <li>bundle install</li>
              <li>bundle exec jekyll serve</li>
            </ul>
            <p>然后访问 http://localhost:4000。</p>
          `
        }
      ]
    }
  ]
};
