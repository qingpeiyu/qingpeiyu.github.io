// 站点数据：左侧菜单 -> 列表 -> 详情
const   SITE = {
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
            <p><strong>卿培瑜</strong> · Android 开发工程师 · 常驻重庆</p>
            <p>软件工程专业，毕业于重庆电子工程职业学院（现重庆电子科技职业大学）。十余年移动端开发经验，从 2011 年起深耕 Android 开发，历经中间件、小工具 APP、车联网、物联网监控、电商直播、低代码平台等多种业务形态。</p>
            <h3>技能</h3>
            <ul>
              <li>熟练掌握 Android 应用开发，在 UI 交互、动画方面经验丰富</li>
              <li>对 Framework 底层、View 绘制与事件处理、动画技术均有研究</li>
              <li>熟悉前端开发及微信小程序应用技术</li>
              <li>具备良好的代码架构和接口设计能力，重视代码质量与可读性</li>
              <li>对 Android 性能优化有一定认识，能妥善平衡功能与性能开销</li>
              <li>具备技术判断与决策能力、产品感觉，能合理评估工时并分解派发任务</li>
            </ul>
            <h3>寄语</h3>
            <p>有独立开发经验，时刻关注新技术；工作认真负责，逻辑分析能力强。能力胜于学历，行胜于言！</p>
          `
        },
        {
          title: "工作经历",
          desc: "2011 年至今 · 移动端开发",
          body: `
            <h3>2023.02 - 2024.10 · 购冕会（重庆）互联网服务有限公司 · 移动、前端小组长</h3>
            <p>技术攻坚与指导组员。使用 Kotlin 搭建 MVVM 架构商城 APP「购免荟」，集成第三方直播平台，实现抖音短视频效果；参与后端需求与技术方案讨论。</p>
            <h3>2021.06 - 2023.02 · 重庆道博机械设备制造有限公司 · Android/Web 开发工程师</h3>
            <p>Android 端主力，负责「莼鲜」APP 项目搭建与维护。解决低代码平台 Vue 多组件数据穿透的笨重写法，构建响应式数据中心；实现 WebSocket 实时同步、断线重连、订阅服务，以及甘特图、看板、表格视图的公式计算与多种 Cell 适配。</p>
            <h3>2019.05 - 2021.05 · 重庆市金刚清泓科技有限公司 · Android 开发工程师</h3>
            <p>移动端负责人，负责安卓项目搭建、接口对接与合作方技术沟通。基于中科院人脸算法，用 JNI + 串口封装终端人脸识别框架，实现约 2 万人脸底库在 200ms 内完成识别并联动开闸与数据上传。</p>
            <h3>2018.02 - 2019.04 · 重庆金付宝网络科技有限公司 · Android 开发、前端组长</h3>
            <p>把控 APP 功能进度、配合后端制定接口字段，开发「车在网」Android 端；阅读 aSmack 源码插入自定义消息，结合百度地图完成司机/乘客端打车全流程业务。</p>
            <h3>2016.04 - 2018.02 · 重庆梅安森科技股份有限公司 · Android 开发工程师</h3>
            <p>用 Retrofit、OkHttp、RxJava 搭建项目基础架构，完成扬尘噪声、乡村污水、安全监控等物联网项目。</p>
            <h3>2014.02 - 2016.04 · 重庆神指奇动网络有限公司 · Android 开发工程师</h3>
            <p>完成长安福特会务、神指日历、计算器大全、神指手电筒、神指锁屏、神指记账等工具类 APP。</p>
            <h3>2011.06 - 2014.01 · 数字天堂（北京）网络技术有限公司 · 移动端中间件工程师</h3>
            <p>使用 MKey 无线中间件产品，一套代码打包安卓/苹果应用（类似 uniapp），快速开发企业移动应用并对接 OA 系统流程。</p>
          `
        },
        {
          title: "重点项目",
          desc: "购免荟 / Thetol / 金刚车宝 / 车在网 等",
          body: `
            <h3>购免荟</h3>
            <p>以消费商理念构建良性消费生态，覆盖衣食住行全品类消费场景。独立搭建 APP 架构，完成直播、抖音视频、商城主流程等重要功能，被评为优秀员工。</p>
            <h3>Thetol</h3>
            <p>专为新工作方式打造的平台。解决 Vue 多组件数据穿透问题、自建响应式数据中心；实现低代码平台甘特图、看板、表格视图的公式计算与多种类型 Cell 适配。</p>
            <h3>金刚车宝</h3>
            <p>基于 GPS 硬件设备上传信息提供车辆服务：行车记录仪视频预览与图片下载、加油、洗车、停车、导航寻车、轨迹回放、实时追踪、电子围栏预警等。技术栈：Retrofit、OkHttp、RxJava、Gson、Room、CC 组件化。</p>
            <h3>车在网</h3>
            <p>让闲置车辆与人力资源得到充分利用的出行平台。阅读 asmack 聊天框架并插入自定义消息实现消息推送；参与需求讨论、任务分配与进度把控，两次被评为优秀员工。</p>
            <h3>长安福特会务</h3>
            <p>为参会者提供资讯、会务报名、行程提醒、Openfire 互动聊天、天气信息等，涉及自定义 View、百度定位、SQLite、ListView 优化、图片异步加载等技术。</p>
          `
        },
        {
          title: "联系方式",
          desc: "电话 / 邮箱 / GitHub",
          body: `
            <ul>
              <li>电话：182 2302 8234</li>
              <li>邮箱：273067323@qq.com</li>
              <li>GitHub：<a href="https://github.com/qingpeiyu" target="_blank">github.com/qingpeiyu</a></li>
            </ul>
            <p>这是我的 GitHub Pages 主页：qingpeiyu.github.io</p>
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
