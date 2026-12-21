# litellm-ui-zh

非侵入式的 **LiteLLM Proxy 管理台（Admin UI）简体中文汉化层**。

一份词典同时构建两个产物：
- `dist/litellm-zh.js`：**团队服务端注入**（Nginx `sub_filter`，成员零安装、纯内网离线可用）
- `dist/litellm-zh.user.js`：**个人浏览器油猴脚本**（Tampermonkey / Violentmonkey）

## 为什么做独立汉化层，而不是 Fork `BerriAI/litellm`？

LiteLLM 发版频率极高（几乎每周都有更新）。虽然 v1.110+ 已开始引入 `react-i18next` 框架（`litellm_language`），但官方目前仅内建英文资源包。Fork 主仓库并直接改前端需要持续解决合并冲突、重新构建庞大镜像。采用**独立 DOM 汉化层**是这类快速迭代开源面板的通行做法：

- **上游零冲突**：升级 LiteLLM 官方镜像无需重新打包前端
- **纯离线安全**：不依赖外部 CDN 或在线翻译接口，适合内网环境
- **数据零误伤**：严格跳过 `code` / `pre` / `textarea` / `sk-...` 密钥、URL、UUID、邮箱和模型 ID
- **随时一键切换**：右下角悬浮 `中文 / EN` 按钮，无刷新即时切换并记忆偏好（`localStorage`）

## 使用方式

### 方式一：个人浏览器（Tampermonkey / Violentmonkey）

1. 安装油猴扩展
2. 导入 `dist/litellm-zh.user.js`
3. 打开你的 LiteLLM 管理台（例如 `http://localhost:4000/ui`），按需在脚本设置中添加匹配的自定义 URL

### 方式二：团队服务端统一部署（Nginx `sub_filter`）

1. 将 `dist/litellm-zh.js` 挂载到 Nginx 容器（如 `/etc/nginx/static/litellm-zh.js`）
2. 参考 [`nginx/litellm-zh.conf`](nginx/litellm-zh.conf) 配置：
   - API / SSE 路由直接透传（`proxy_buffering off`，不做任何内容改写）
   - 仅对 HTML 页面响应通过 `sub_filter` 在 `</body>` 前注入 `<script src="/_zh/litellm-zh.js" defer></script>`

## 本地开发与构建

```bash
npm run build
```

修改 `src/dict.json`（精确词条 `exact` 或正则模板 `patterns`）或 `src/runtime.js` 后，运行 `npm run build` 重新生成 `dist/` 下两个产物。

## 术语与 PR 规范

- 新增词条优先保持界面简洁：如 `Virtual Keys` → `虚拟密钥`、`Guardrails` → `安全护栏`、`Usage` → `用量统计`
- 不要翻译品牌名、协议缩写与技术枚举（如 `MCP`、`SSO`、`RPM`、`TPM`、`OpenTelemetry`）
- 提交 PR 前请确保运行过 `npm run build` 并同步提交更新后的 `dist/`

## License

[MIT](LICENSE)
