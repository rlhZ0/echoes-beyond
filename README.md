# 群星回信 · 星潮

[**打开作品，点击「启航」**](https://rlhz0.github.io/echoes-beyond/)

从纸带上的第一个孔出发，看机器学会辨认一头鲸。教它听你的节拍，和它一起写一封信，去群星之间寻找回声。

[![《群星回信》开场画面](cover.jpg)](https://rlhz0.github.io/echoes-beyond/)

主线约 5 分 27 秒，驻足和写信时间另计。建议用支持 WebGL 2 的桌面 Chrome 或 Edge 打开，开启图形加速，横屏并戴上耳机。首次加载约 71 MB。画面含强光、旋转和快速推进。

## 航行

- 点击左上角「星图」或按 G，可以直接前往十五个地点。按空格驻足或继续，按 F 全屏、M 静音、C 切换字幕。
- 在「相识」输入昵称后，点「确认并启程」或按回车。也可以选择匿名。「窗前」会自动写完两句话，点「换一封」可以重选。
- 在「故乡」点亮地球上的一盏灯。在「来信」选择送出鲸歌或静静聆听，沿不同的路线抵达终点。

AI 是故事中的回信人，对话来自六组预写的信。作品不调用在线 AI 服务。昵称、节拍、信件和点灯位置只保留在当前页面内存中，作品不会上传这些内容。刷新页面即可重新开始。

## 本地运行

仓库包含已构建的网页。在仓库根目录运行 `python -m http.server 8080 --bind 127.0.0.1`，打开 [本地页面](http://127.0.0.1:8080/) 即可体验。

修改 `src/` 中的场景或交互代码后，用 Node.js 运行 `npm ci` 和 `npm run build` 重新生成 `film.js`。网页通过相对路径加载 `assets/` 中的模型、贴图和声音。GitHub Pages 使用 main 分支根目录。

## 素材与许可

- [Three.js](https://threejs.org/) 采用 [MIT 许可](notices/Three.txt)。
- 地球昼夜、云层和银河星野贴图来自 [Solar System Scope](https://www.solarsystemscope.com/textures/)，按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 使用，经过缩放、压缩及调色。
- 数字面容以 Google [MediaPipe 标准网格](https://github.com/google-ai-edge/mediapipe/blob/master/mediapipe/modules/face_geometry/data/canonical_face_model.obj) 为基础，经细分、重塑和平滑处理，采用 [Apache 2.0 许可](notices/MediaPipe.txt)。
- 上海外滩、工业日落和贝尔法斯特日落全景，以及金属板和岩石表面纹理来自 [Poly Haven](https://polyhaven.com/license)，按 CC0 使用。
