# litellm-ui-zh

非侵入式的 **LiteLLM Proxy 管理台（Admin UI）简体中文全量汉化包**（适配 **LiteLLM v1.110.4** 全部 **143 个命名空间 / 14,067 条官方 i18n 词条**）。

## 仓库结构

- `locales/en.json`：LiteLLM v1.110.4 官方英文 i18n 资源包
- `locales/zh-CN.json`：与 `en.json` 键结构严格一一对应的完整简体中文包（保留全部 `{{var}}` 与 `<tag>` 占位符，可直接用于未来向上游提 PR）
- `src/overrides.json`：人工精校的高优先级术语与正则规则（构建时优先覆盖）
- `src/runtime.js`：高性能零依赖 DOM 翻译引擎（前缀分桶正则 + 缓存，支持 `中文 / EN` 一键无刷新切换）
- `dist/litellm-zh.js`：**团队服务端注入**（Nginx `sub_filter` + gzip，成员零安装、纯内网离线可用）
- `dist/litellm-zh.user.js`：**个人浏览器油猴脚本**（Tampermonkey / Violentmonkey）

## 为什么做独立汉化层，而不是 Fork `BerriAI/litellm`？

LiteLLM 发版频率极高（几乎每周都有更新）。虽然 v1.110+ 已内置 `react-i18next` 框架（`litellm_language`），但官方目前仅内建英文资源包。采用**独立汉化层 + 标准 `locales/zh-CN.json`** 兼顾两头：

- **上游零冲突**：升级 LiteLLM 官方镜像无需重新打包前端
- **纯离线安全**：不依赖外部 CDN 或在线翻译接口，适合内网环境
- **克制留白、数据零误伤**：严格跳过 `code` / `pre` / `textarea`（正文） / `input`（值） / `sk-...` 密钥、URL、UUID、邮箱、模型 ID，以及 `snake_case` / `UPPER_SNAKE_CASE` / `kebab-case` 配置键名、API 路径和后端技术说明（保持干净英文便于对照 `config.yaml` 与官方文档）；保留 `<input placeholder>` 与 `<textarea placeholder>` 翻译
- **高性能**：前缀分桶正则分发 + 翻译结果缓存，数字占位符严格限定纯数字匹配避免半中半英误伤
- **一键切换**：右侧边缘悬浮 `中/EN` 标签（不遮挡底部操作栏），无刷新即时切换并记忆偏好（`localStorage`）

## 使用方式

### 方式一：个人浏览器（Tampermonkey / Violentmonkey）

1. 安装油猴扩展
2. 导入 `dist/litellm-zh.user.js`
3. 打开你的 LiteLLM 管理台（例如 `http://localhost:4000/ui`），按需在脚本设置中添加匹配的自定义 URL

### 方式二：团队服务端统一部署（Nginx `sub_filter`）

1. 将 `dist/litellm-zh.js` 挂载到 Nginx 容器（如 `/etc/nginx/static/litellm-zh.js`）
2. 参考 [`nginx/litellm-zh.conf`](nginx/litellm-zh.conf) 配置（推荐开启 `gzip on;` 并带 `?v=1.0.3` 查询参数防缓存）：
   - API / SSE 路由直接透传（`proxy_buffering off`，不做任何内容改写）
   - 仅对 HTML 页面响应通过 `sub_filter` 在 `</body>` 前注入 `<script src="/_zh/litellm-zh.js?v=1.0.3" defer></script>`
   - **可选人民币符号**：若你在 `config.yaml` 中直接按人民币（CNY）配置模型单价，可加上 `data-currency="CNY"`（如 `<script src="/_zh/litellm-zh.js?v=1.0.3" data-currency="CNY" defer></script>`），页面金额会自动将 `$` / `USD` 显示为 `¥` / `CNY`（默认不改写货币符号）

## 本地开发与构建

```bash
npm run build
```

修改 `locales/zh-CN.json`、`src/overrides.json` 或 `src/runtime.js` 后，运行 `npm run build` 自动重新生成 `dist/` 下两个产物（构建脚本会自动将 `{{var}}` 词条编译为前缀分桶正则，并拆解 `<tag>` JSX 片段）。

## 术语与 PR 规范

- 统一术语：`Guardrails` → `安全护栏`、`Policies` → `策略`、`Usage` → `用量统计`、`Auto Router` → `自动路由`
- 不翻译品牌名、协议缩写与技术枚举（如 `MCP`、`SSO`、`RPM`、`TPM`、`OpenTelemetry`），以及 **`Virtual Key` / `Virtual Keys`**（与官方文档保持一致，故意保留英文）
- 提交 PR 前请确保运行过 `npm run build` 并同步提交更新后的 `dist/`

## License

[MIT](LICENSE)
