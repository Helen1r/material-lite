# Material Lite

零依赖、纯离线、单文件的 Material Design 3 组件库。
专为 WebCatX / Sketchware 等「手机端离线 APK」场景设计。

## 为什么有这个库

Material UI / Vuetify / Material Web 都需要 npm、构建工具或 CDN，
在 file:// 协议和老版本 WebView 里跑不起来。
Material Lite 只有一个 JS 文件，引进来就能用，断网也正常。

## 特性

- 单文件，零依赖，不引任何 CDN / 字体外链
- 18 个组件：Button / FAB / Card / TextField / Switch / Checkbox /
  Radio / Slider / Chip / List / Progress / Dialog / Snackbar /
  NavBar / AppBar / Tabs / Badge / Banner
- 50+ 内置 SVG 图标，无 emoji
- Material Design 3 官方规范配色
- 字体栈：Google Sans → Roboto → Noto Sans SC → system-ui

## 用法

<script src="material-lite.js"></script>
<script>ML.init()</script>

ML.button('点我', {icon:'check', onclick:"ML.snackbar('Hello')"})
ML.textField('用户名', {icon:'person'})
ML.card('标题', '内容')

## 浏览器支持

Android WebView 53+、Chrome 53+、几乎所有现代浏览器。

## License

MIT
