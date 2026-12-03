# dsh-nier-theme

DeepSeek Harness 桌面端主题，角色是 Cygames《碧蓝幻想》里的**尼娅（Nier）**。

## 角色说明

这里的尼娅是**《碧蓝幻想》（Granblue Fantasy）**的暗属性角色：黑纱、玫瑰、蓝宝石小皇冠，死亡意象。

**不是**《尼尔：机械纪元》（NieR:Automata，PlatinumGames / Square Enix）里的尼尔。两边中文名撞了，但不是一个作品、不是一个角色，设计也完全不同。

## 功能

- 119 个 alias token 的明暗配色。
- 全窗口壁纸 + 角落压暗，鼠标视差。
- 低密度点阵粒子，从壁纸采样，纯装饰。
- 侧栏品牌区：头像 + NIER 字标。
- 贴纸挂在：新会话按钮、主页欢迎区、添加文件入口、评价按钮。
- 吉祥物动画：低头翻书循环，锚定在输入框加号按钮左侧，只在当前会话正在跑时出现。
- 可选完成提示音：会话结束时响一次，勾选开关时当场试听。
- 启动问候：壁纸从中间向两侧拉开，NIER 字标上浮消失。
- 「通用设置」里的主题卡片：配色档位、壁纸/表情/提示音开关、色板、表情画廊。
- 语言：中、英、日、德、西、法、葡、俄。

## 环境要求

- DeepSeek Harness Desktop 0.2.x
- 构建需要 Node.js 24 或更新

## 安装

1. 把整个包复制到 `<DSH_HOME>/profiles/desktop/node_modules/dsh-nier-theme`
2. 在 `<DSH_HOME>/profiles/desktop/package.json` 里：
   - `dependencies` 加 `"dsh-nier-theme": "link:<路径>"`
   - `dsh.profile.bundles` 加 `"dsh-nier-theme"`
3. 先备份这个 package.json，再重启 DSH。

## 构建与验证

```sh
node scripts/build.mjs    # → lib/client.js
node scripts/smoke.mjs    # 形状测试：token、effect、插槽、语言包、controller
```

`smoke.mjs` 证明接线对了，不证明好看。

## 卸载

从 `node_modules` 删掉链接，从 `package.json` 删掉那两处，重启 DSH。

## 素材

| 文件 | 尺寸 | 说明 |
|---|---|---|
| `assets/wallpaper.webp` | 1920×1080 | 全窗口壁纸 |
| `assets/mascot.webp` | 313×313 | 动画 WebP，透明底，循环 |
| `assets/sticker-0.webp` … `sticker-3.webp` | 384×384 | 静态 WebP，透明底 |
| `assets/sticker-4.webp` | 300×300 | 可选，只出现在设置卡片画廊 |
| `assets/complete.wav` | 短音效 | 完成提示音（可选） |

贴纸和吉祥物是自制素材；壁纸取自《碧蓝幻想 Versus: Rising》（GBVSR），只限本机自用。

`lib/` 不提交，因为构建会把素材 base64 内嵌进 `lib/client.js`。
