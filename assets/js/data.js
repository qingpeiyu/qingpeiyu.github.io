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
            <h3>2025.01 - 至今</h3>
            <p>金融行业</p>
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
      label: "AI项目",
      items: [
        {
          title: "AndroidPadNavigation",
          desc: "类 Activity 导航模型的 Fragment 框架，适配平板双栏与手机单屏",
          body: `
            <p>一套<strong>类 Activity 导航模型</strong>的 Fragment 框架，对标 Activity 的 launchMode / startActivityForResult / setResult / onBackPressed / Intent 事件体系，同时适配平板双栏与手机单屏两种形态。</p>
            <h3>核心组件</h3>
            <ul>
              <li><code>FragmentStackManager</code> — 核心调度引擎：单栈（mainStack）+ 附着区（attachedTag），按 launchMode 分派压栈/复用/弹栈；所有操作同一事务完成</li>
              <li><code>BaseNavigationFragment</code> — 业务基类：导航 API、子容器栈管理（MRU 顺序）、懒加载、可见性分发、结果回调、事件通信、回退递归分发</li>
              <li><code>BaseNavigationActivity</code> — 手机端宿主基类：统一回退 + 进程恢复 + 后台超时重置</li>
              <li><code>NavRequest</code> — 导航请求描述：screenKey（reified 自动推导）、launchMode、arguments、containerId、一次性 animations、identity 防冲突</li>
              <li><code>LaunchMode</code> / <code>StackAnimations</code> / <code>EventTarget</code> / <code>StackManagerProvider</code></li>
            </ul>
            <h3>五种启动模式</h3>
            <table>
              <thead><tr><th>模式</th><th>行为</th></tr></thead>
              <tbody>
                <tr><td>STANDARD</td><td>每次新建实例压栈，原栈顶 hide</td></tr>
                <tr><td>SINGLE_TOP</td><td>栈顶同类则复用 → onNewArguments()；否则同 STANDARD</td></tr>
                <tr><td>SINGLE_TASK</td><td>栈中已有同类 → 弹出其上方所有，复用回调</td></tr>
                <tr><td>SINGLE_TASK_CLEAR_ME</td><td>已有同类 → 连同自身全部移除，重新创建压栈</td></tr>
                <tr><td>ATTACHED</td><td>单实例附着区，pop / popToRoot / clearAll 均不可移除，回退穿透到父</td></tr>
              </tbody>
            </table>
            <h3>关键能力</h3>
            <p><strong>多容器嵌套栈</strong>：Fragment 声明 childContainerId 即获得子栈管理器，支持任意数量容器；navigateChild / navigateChildTo 按容器路由（MRU 排序）；navigateTo 从子 Fragment 视角在父级/祖先容器中导航；containingStack() 纯查找无副作用。</p>
            <p><strong>回退分发（6 级链）</strong>：容器栈按 MRU 逆序递归分发 → 可见子 Fragment 扫描 → 自身 onBackPressed 拦截 → childFragmentManager back stack → 兜底弹出父栈栈顶（根保护，栈深 > 1 才弹）→ 交给系统。</p>
            <p><strong>结果回调（对标 Activity）</strong>：navigateForResult(request, requestCode) → 目标 setResult / finishWithResult → 发起方 onFragmentResult；pop 自动清理注册表。</p>
            <p><strong>事件通信（emit + EventTarget）</strong>：LAUNCHER / STACK / PARENT / SIBLINGS / CHILDREN / GLOBAL 六种投递目标，非栈成员（ViewPager2 页面、raw 子页）自动降级到宿主语义。</p>
            <p><strong>状态恢复</strong>：saveState/restoreState 保存 mainStack + screenKeyRegistry + attachedTag，逐容器还原 MRU 顺序；进程死亡恢复 + 后台超时清栈双链路。</p>
            <p><strong>懒加载与可见性</strong>：onLazyLoadData 首次可见仅一次（进程恢复跳过）；可见性取 isHidden / lifecycle / 祖先三层交集，兼容 show/hide、ViewPager2、父级 hide 场景。</p>
            <h3>设计亮点</h3>
            <ul>
              <li>事务原子性：add / hide / show / remove 同一事务，commit 后才动内存数据</li>
              <li>容器背景穿透：FragmentLifecycleCallbacks 递归清除纯色 ColorDrawable</li>
              <li>destroy() 生命周期守卫：防止销毁后误操作栈、防泄漏</li>
              <li>identity 防冲突：screenKey + AtomicInteger 自增序号作 Tag</li>
              <li>API 表面最小化：一套 NavRequest 覆盖所有模式与容器，调用方零样板</li>
              <li>查找与导航分离：parentStackFor（可 get-or-create）与 containingStack（纯查找）职责明确</li>
              <li>跨代容器解析：显式 containerId 可命中任一祖先</li>
            </ul>
            <h3>推荐用法</h3>
            <pre><code>// 1. 定义 Screen（screenKey/launchMode/创建逻辑集中一处）
data class MessageDetailScreen(
    override val arguments: Bundle = Bundle()
) : NavRequest {
    override val screenKey = MessageDetailFragment::class.java.simpleName
    override val launchMode = LaunchMode.SINGLE_TASK
    override fun createFragment() = MessageDetailFragment.newInstance(arguments)
}

// 2. 导航
navigate(MessageDetailScreen(args))          // 到所属栈
navigateChild(MessageDetailScreen(args))     // 到自己的子容器栈
navigateChildTo(R.id.fl_pane, request)       // 到自己指定的子容器
navigateTo(R.id.fl_full_screen, request)     // 到父级/祖先的容器

// 3. 获取结果
navigateForResult(EditScreen(args), REQUEST_EDIT)
override fun onFragmentResult(req: Int, code: Int, data: Bundle) { ... }

// 4. 事件
emit("data_updated", data, EventTarget.LAUNCHER)</code></pre>
          `
        },
        {
          title: "轻舟浏览器",
          desc: "GeckoView 主版本 + Cromite 自编译极速版，双版本战略",
          body: `
            <p>轻舟浏览器，双版本战略：主版本用成熟内核快速迭代功能；极速版对标夸克，把能力下沉进 Chromium 源码树（品牌化 → 嗅探引擎 → 网络层 → 下载 → 播放器）。</p>
            <h3>下载</h3>
            <p><a href="https://fir.xcxwo.com/lightBoat" target="_blank" rel="noopener">https://fir.xcxwo.com/lightBoat</a></p>
            <h3>版本概览</h3>
            <table>
              <thead><tr><th>维度</th><th>主版本</th><th>极速版</th></tr></thead>
              <tbody>
                <tr><td>内核</td><td>GeckoView 133（AAR 嵌入）</td><td>Chromium 147（Cromite fork 自编译）</td></tr>
                <tr><td>技术栈</td><td>Kotlin + View + Media3/ExoPlayer</td><td>Chromium 源码树（Java/C++/JNI）</td></tr>
                <tr><td>构建</td><td>AGP 8.5.2 + Gradle 8.7</td><td>Docker 版本锁定镜像 + ninja</td></tr>
                <tr><td>APK 体积</td><td>76.6MB（两轮瘦身）</td><td>ChromePublic 基础 169.8MB</td></tr>
              </tbody>
            </table>
            <h3>主版本 · 内核迁移：WebView → GeckoView 133</h3>
            <ul>
              <li>迁移动因：WebView 对 blob:/MSE 播放、新窗口、下载行为控制力不足；133 为最后一个兼容 compileSdk 34 + AGP 8.5.2 的稳定版</li>
              <li>嗅探从 shouldInterceptRequest 劫持改为<strong>内置 WebExtension</strong>（background.js 捕获媒体请求与真实头；content.js 扫 video 元素 + og:title + 选集列表）</li>
              <li>onNewSession 处理 target="_blank" 避免链接静默丢失；setActive 移到 onStart/onStop 修复后台返回白屏</li>
              <li>进程恢复：SessionState 持续快照 → onSaveInstanceState → restoreState</li>
            </ul>
            <h3>主版本 · 媒体嗅探体系（三层递进）</h3>
            <ul>
              <li>① JS 注入：每 3s 重扫 video 元素，取 src/duration/分辨率，影片名 og:title &gt; h1 &gt; title</li>
              <li>② WebExtension / 网络观察：m3u8/媒体直链 + 真实请求头（Referer/UA/Cookie/Origin/Range）</li>
              <li>③ 全屏兜底：onShowCustomView 叠加下载按钮</li>
              <li>候选管理：去重、过滤 ts 分片、按时长分桶（正片 ≥90s 置顶、广告 &lt;60s 垫底）；悬浮球计数角标</li>
              <li>影片名升级为<strong>选集结构识别</strong>（series + episode），含评论区分页误判三重修复；识别名仅作下载前重命名弹窗预填值</li>
            </ul>
            <h3>主版本 · 下载体系</h3>
            <ul>
              <li>双通道：直链走 DownloadManager（带身份头过防盗链）；m3u8/HLS 走自研 HlsDownloader 分段引擎（AES-128 解密、fMP4 支持、合并 mp4/ts）</li>
              <li>防盗链自适应 AuthPolicy：401/403 自动按序换策略重试（原始头 → 列表页 Referer → 站点根 → 去 Cookie → 仅 UA），成功策略沿用</li>
              <li>可靠性：分片粒度持久化 + 前台服务断点续传 + 暂停/继续 + 边下边播</li>
              <li>存储：公共 Download/LightBrowser，API29+ 走 MediaStore 免权限</li>
              <li>交互：下载前可编辑命名弹窗；下载列表长按才显示删除（防误触）</li>
            </ul>
            <h3>主版本 · 播放器（Media3 / ExoPlayer 1.4.1）</h3>
            <ul>
              <li>数据源按协议路由：本地 content:// 与在线 HTTP 分流，在线统一带身份头（15s 超时 + 跨协议重定向）</li>
              <li>倍速 0.75~2.0、长按 3x 快进、清晰度/字幕切换、系统画中画、横屏沉浸式全屏</li>
              <li>隐形播放记录：LRU 上限 10 条，key 去 query 归一化（防盗链站签名 URL 每次不同），看完自动移除，仅续播提示</li>
            </ul>
            <h3>极速版 · Cromite fork 自编译</h3>
            <ul>
              <li>编译：uazo/cromite-build 版本锁定 Docker 镜像，32GB 内存安全阀（symbol_level=0 等），代理打通 Docker Hub 与 CIPD，首编 4.5h、增量重建分钟级</li>
              <li>品牌化：包名 com.peer.lightboat.chromium、UA 追加 LightBoat/1.0、黄底白船图标 5 密度覆盖、全局换肤轻舟靛蓝系（#5046E5）</li>
              <li>P3 媒体嗅探引擎：isolated world JS 采集 → console 桥 → C++ sniffer → JNI 回 Java，浮球弹窗（复制/系统下载/HLS 自研下载）</li>
              <li>P4 网络层嗅探：纯观察 mojo 代理（WillCreateURLLoaderFactory 包 URLLoaderClient，按 MIME 分类上报）</li>
            </ul>
            <h3>工程化 · 两轮 APK 瘦身</h3>
            <ul>
              <li>ABI 裁剪：631.7MB → 172.5MB（-73%，abiFilters arm64-v8a）</li>
              <li>R8 + 资源：172.5MB → 76.5MB（-55.6%；坑：R8 裁掉 GeckoView 反射类导致闪退，必须 -keep org.mozilla.gecko**）</li>
            </ul>
          `
        }
      ]
    }
  ]
};
