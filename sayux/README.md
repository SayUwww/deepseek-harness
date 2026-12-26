# SayUx 下游定制说明

SayUx 是 DeepSeek Harness（DSH）的下游发行版。本目录记录与上游的差异、设计边界和同步上游的操作方式。目标是在保留 DSH 插件生态的同时，把面向用户的产品身份改为 SayUx。

## 定制原则

- **兼容标识不改名。** `@deepseek-ai/dsh-*` 包名、`package.json` 的 `dsh` 清单字段、`engines.dsh`、`DSH_HOME`、`DSH_AGENTS_HOME`、插件服务名、RPC 命名空间和 DeepSeek 模型提供方 ID 是插件协议的一部分，不能为了品牌替换而重命名。
- **只投影显示文案。** 上游语言包保留原文；SayUx 构建在渲染时把产品名 `DeepSeek Harness` 投影为 `SayUx`，把中文标语 `探索未至之境` 投影为 `倾听感受思考`。`{name}` 等调用方参数不做替换，避免修改用户内容。
- **不内置 DeepSeek 模型入口。** SayUx 默认组合不挂载 DeepSeek API Key 或账号计费模型提供方，也不预选默认模型。相关代码包和提供方 ID 仍保留在仓库中，供上游同步、显式 SDK 调用或第三方插件使用；用户可在模型设置中通过保留的通用提供方插件配置其它模型。
- **默认目录改名，显式配置不变。** 新用户的默认数据根目录是 `~/.sayux`；显式 `DSH_HOME` 与 `dshHome` 配置仍具有最高优先级。工作区内的项目级 `.dsh/skills` 等约定保持不变，以免破坏上游与插件约定。
- **小改动面。** 优先在现有扩展点和单一投影层实现；不删除上游功能包、不改变 Session 格式、不删除 DeepSeek 登录包的源码，以便上游同步和插件继续加载。

## 当前定制

| 项目 | SayUx 行为 | 主要实现位置 |
|---|---|---|
| 产品名 | 默认和 `official` 构建标题为 `SayUx`；桌面壳、菜单、安装器、打包产物名同步改为 SayUx | `scripts/client-build-environment.ts`、`apps/desktop/src/brand-copy.ts`、`apps/desktop/src/locale.ts`、`apps/desktop/scripts/*` |
| 品牌图标 | Web favicon/PWA 图标、桌面应用/托盘图标、安装器/卸载器图形与欢迎页字标均使用 SayUx 的蓝灰**鲨鱼鳍**；侧栏、折叠栏和首页 Hero 使用鱼鳍标记与 SayUx 字标。图形依据 `sayux/branding/shark-fin-source.jpg` 参考图矢量化，保留其浅灰蓝底、蓝灰鳍面、深蓝描边与水波 | `sayux/branding/shark-icon.svg`、`sayux/branding/shark-fin-source.jpg`、`apps/web/public/*`、`apps/desktop/resources/*`、`apps/desktop/installer/assets/*`、`packages/client/ui-brand-official/src/client/*` |
| 首页效果 | 不再注册上游 `conversation.hero.frame` 的鲸鱼背景动画；同时仍保留上游源码与单元测试 | `packages/client/ui-brand-official/src/client/index.ts` |
| 中文标语 | `探索未至之境` → `倾听感受思考` | `packages/client/locale/src/brand-copy.ts`、`apps/desktop/src/brand-copy.ts` |
| 原生账号登录 | 组合中关闭 `ui-settings-account`、`ui-account-notifications`、`llm-deepseek-account`、`deepseek-chat-import`；`deepseek-account` 的 `signInEnabled: false` 在服务层拒绝 `startSignIn`；新机器首次启动不再弹出 DeepSeek API Key 欢迎页，直接进入工作区，在“设置 → 模型 → 添加模型提供商”中配置第三方模型 | `packages/bundle/base/cordis.patch.yml`、`packages/bundle/web-app/cordis.patch.yml`、`packages/account/deepseek-account/src/index.ts`、`apps/desktop/src/brand-copy.ts`、`apps/desktop/src/main.ts`、`apps/desktop/src/welcome-*.ts`、`apps/desktop/src/client/WelcomePage.tsx` |
| 内置模型 | 默认组合关闭 `llm-deepseek`（`deepseek-official`）与 `llm-deepseek-account`，模型设置页不再显示 DeepSeek API 内置卡片；`agent-default-model` 的 provider/model 为空，由用户添加模型后自行选择；关闭依赖 DeepSeek API 请求的 `session-log-deepseek`，通用设置中同步移除“帮助改进 DeepSeek 模型与产品”；保留 `llm-pi-ai` 等通用提供方能力与模型插件接口 | `packages/bundle/base/cordis.patch.yml`、`sayux/scripts/verify-sayux.mjs` |
| 用户目录 | 默认 `~/.dsh` → `~/.sayux`；卸载器默认清理路径同步修改 | `packages/util/home-paths/src/index.ts`、`apps/desktop/installer/uninstall-data.h`、`packages/experimental/liveshare/src/host/share-host.ts` |
| 自动检查 | 一条无依赖命令校验品牌图标、标题、标语、登录关闭、默认目录以及兼容标识 | `sayux/scripts/verify-sayux.mjs` |

### Windows 本地安装包

在 Windows x64 构建机上安装仓库文档列出的打包工具后，执行：

```powershell
pnpm run package:desktop:win:x64:unsigned
```

该命令执行完整构建、原生 helper 编译、Electron/Node/Python 运行时准备、NSIS 封装和打包后运行时冒烟检查。产物位于 `apps/desktop/.desktop-build/targets/win-x64/unsigned-artifacts/`。它使用本地、被 Git 忽略的 `apps/desktop/.env.windows`：SayUx 本地配置使用 `com.sayux.desktop`；未签名构建不发布自动更新，策略服务域名为满足预检的占位配置。正式分发时请改用真实策略服务并按发布文档签名。

安装包为当前用户安装，应用身份为 `SayUx` / `sayux-desktop`，Electron 用户数据位于 `%APPDATA%\SayUx`，不会与已安装的 DeepSeek Harness 共用或抢占其 Electron 用户数据。应用运行时数据仍由 `DSH_HOME` 决定，默认是 `~/.sayux`。

### 品牌投影的启用条件

Web 客户端仅在构建标题为 `SayUx` 时启用文案投影。标准 `pnpm build`、`pnpm run dev:web`、`official` profile 以及未签名打包使用的 `local` profile 都会注入该标题；鱼鳍品牌包在所有 profile 中都会填充侧栏和 Hero。上游默认值或测试在未注入标题时不受影响。

桌面 Electron 壳始终使用 SayUx 投影。上游后续新增到 `apps/desktop/src/locale.ts` 的语言项只要包含 `DeepSeek Harness`，无需逐项修改即可自动显示 SayUx。

### 旧 `.dsh` 数据

程序不会自动移动、覆盖或删除已有的 `~/.dsh`。需要沿用旧数据时，可先备份再复制：

```powershell
# Windows PowerShell；确认目标 ~/.sayux 尚不存在或已备份
Copy-Item -Recurse -LiteralPath "$HOME\.dsh" -Destination "$HOME\.sayux"
```

也可以显式指定 `DSH_HOME=$HOME/.dsh` 继续使用旧目录。后者是有意的兼容覆盖，不会创建 `.sayux`。

### 未改名的兼容面

`@deepseek-ai/dsh-*`、`@deepseek-ai/cordis`、`dsh` 清单字段、`engines.dsh`、`DSH_HOME`、`DSH_AGENTS_HOME`、`x-deepseek-harness-*` 请求头、SDK 线协议名、模型提供方 ID、工作区项目级 `.dsh` 目录均未改名。这样现有插件无需改 manifest、导入路径或配置键。原生 DeepSeek 登录和模型提供方包未被删除：相关包仍随工作区发布，上游默认行为仍是启用，SayUx 仅在自身组合与服务配置中关闭，第三方插件仍可按需重新启用或注册自己的提供方。

## 同步上游

仓库已配置两个 remote：

- `origin`：`https://github.com/SayUwww/deepseek-harness.git`（个人 fork；`SayUx` 分支）
- `upstream`：`https://github.com/deepseek-ai/deepseek-harness.git`（官方上游；`master` 分支）

建议把定制保持在独立提交中，使用 merge 同步，已推送的 `SayUx` 分支无需强推：

```powershell
git fetch upstream master
git switch SayUx
git merge --no-ff upstream/master
```

若更希望线性历史，可在未推送时使用 `git rebase upstream/master`。无论哪种方式，同步后的收尾步骤相同：

```powershell
# 重新生成所有由 shark-icon.svg 派生的图标和安装器图片
node sayux/scripts/render-brand-assets.mjs
pnpm --filter @deepseek-ai/dsh-desktop run render:tray-icon

# 校验 SayUx 关键不变量（无需额外依赖）
node sayux/scripts/verify-sayux.mjs
```

`render-brand-assets.mjs` 通过工作区的 `sharp` 依赖渲染 SVG，并刷新 Web/桌面图标和安装器图片。托盘 `.ico` 由上游多尺寸渲染器从 `resources/icon-windows.svg` 生成：`pnpm --filter @deepseek-ai/dsh-desktop run render:tray-icon`（输出 16、20、24、32、40、48、64 px 位图）。

### 冲突处理顺序

1. **先接受上游逻辑改动。** 对 `packages/client/locale/src/client/index.ts`、`scripts/client-build-environment.ts`、`packages/account/deepseek-account/src/index.ts` 等文件，保留上游新增的参数、错误处理和测试，再把 SayUx 的小段钩子放回去：`brandCopy(...)` 调用、`DSH_CLIENT_TITLE: 'SayUx'` 与默认标题、`signInEnabled` 配置及 `startSignIn` 检查。
2. **组合文件的开关要保留。** 在 `packages/bundle/base/cordis.patch.yml` 保留 `signInEnabled: false`、`llm-deepseek`、`llm-deepseek-account`、`session-log-deepseek` 的 `disabled: true`，以及 `agent-default-model` 的空 provider/model；在 `packages/bundle/web-app/cordis.patch.yml` 保留 `ui-settings-account`、`ui-account-notifications` 与 `deepseek-chat-import` 的 `disabled: true`。如果上游改了这些行的 id 或插件名，按新名称关闭对应的原生账号与模型入口，并更新验证脚本。
3. **品牌包以 SayUx 展示为准。** `packages/client/ui-brand-official` 是上游用于替换品牌的扩展席位；保留 SayUx 的 `Brand.tsx`、`Brand.module.css`、`src/client/index.ts` 与对应测试，同时接受上游 `package.json` 的依赖、版本、导出和构建配置更新。不要重新注册鲸鱼背景层。
4. **文案靠投影层吸收。** 如果上游新增产品名变体（例如不同大小写、新的中文标语键），只扩展 `brand-copy.ts` 的映射，不批量改上游语言包。若调用方参数中包含产品名，它必须保持为调用方原文。
5. **资源冲突交给生成器。** 纯品牌二进制图标或 installer 图片冲突时保留当前分支版本，合并完成后运行 `render-brand-assets.mjs` 重新生成，再检查 `git diff`。`shark-fin-source.jpg` 是用户提供的参考原图；`shark-icon.svg` 是从它提炼的矢量源，生成器会把该矢量同步到客户端品牌包，并派生 favicon、桌面图标和安装器图片。`apps/desktop/renderer/assets/welcome-brand.svg` 与生成器输出均属于 SayUx 品牌资产，不应被上游旧图标覆盖。
6. **目录和打包名检查。** 保持 `DSH_HOME_DIR_NAME = '.sayux'` 与 `.dsh` 回退文案更新；如果上游新增个人目录路径的默认值、安装器清理路径或桌面产物名，按同一规则改为 `.sayux` / `SayUx` / `sayux-`，不要把技术兼容标识一起改掉。
7. **桌面快照仅在确认差异后更新。** 上游改动可能让 `apps/desktop/tests/expected` 里出现新的品牌文本快照；确认差异仅来自 SayUx 投影后，更新对应期望文件。欢迎页原生登录相关测试只有在“上游默认启用、SayUx 传 `signInEnabled: false`”两条路径都覆盖时才保留。

### 最小回归检查

```powershell
node sayux/scripts/verify-sayux.mjs
pnpm exec vitest run packages/client/locale/tests/brand-copy.client.spec.ts packages/client/ui-brand-official/tests/browser-plugin.client.spec.tsx packages/util/home-paths/tests/home-paths.spec.ts packages/account/deepseek-account/tests/account.spec.ts apps/desktop/tests/locale.spec.ts apps/desktop/tests/welcome-host.spec.ts apps/desktop/tests/welcome-renderer.client.spec.tsx scripts/client-build-environment.client.spec.ts scripts/dev-web.spec.ts
```

上游修改 Web bundle 组合后，还应通过该仓库的真实 profile 测试或构建产物确认：设置中不再出现账号与余额/登录入口或内置 DeepSeek API 模型卡片，空模型列表仍能打开添加提供方入口，第三方客户端与模型插件仍可被 `web-app` 加载。

Windows 安装包需额外在实际安装后确认：未配置凭据时直接进入工作区且不弹出 DeepSeek API Key 欢迎页；模型设置页提供“添加模型提供商”；卸载后移除 `%APPDATA%\SayUx`、卸载注册项、快捷方式和 `dsh` 协议登记，同时不删除旧 DeepSeek Harness 的数据目录。
