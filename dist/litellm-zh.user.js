// ==UserScript==
// @name         LiteLLM 管理台汉化 (litellm-ui-zh)
// @namespace    https://github.com/down1982/litellm-ui-zh
// @version      0.2.1
// @description  Non-invasive Chinese (zh-CN) UI localization overlay for LiteLLM Proxy Admin Dashboard
// @author       down1982
// @license      MIT
// @homepageURL  https://github.com/down1982/litellm-ui-zh
// @match        *://*/ui*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

/*! litellm-ui-zh v0.2.1 | MIT License | https://github.com/down1982/litellm-ui-zh */
(function () {
  'use strict';

  const STORAGE_KEY = 'litellm_ui_zh_enabled';
  const DICT = {
  "exact": {
    "Home": "首页",
    "Virtual Keys": "虚拟密钥",
    "API Keys": "API 密钥",
    "Keys": "密钥",
    "Test Key": "测试密钥",
    "Models + Endpoints": "模型与端点",
    "Models": "模型",
    "Model Hub": "模型广场",
    "Model Access Groups": "模型访问组",
    "Access Groups": "访问组",
    "Usage": "用量统计",
    "Global Usage": "全局用量",
    "Teams": "团队",
    "Internal Users": "内部用户",
    "Users": "用户",
    "Organizations": "组织",
    "Customers": "客户",
    "Budgets": "预算",
    "Logs": "调用日志",
    "Request Logs": "请求日志",
    "Audit Logs": "审计日志",
    "Guardrails": "安全护栏",
    "MCP Servers": "MCP 服务",
    "MCP Tools": "MCP 工具",
    "Agents": "智能体",
    "Agent Hub": "智能体中心",
    "Evals": "评测",
    "Datasets": "数据集",
    "Investigations": "排查记录",
    "Findings": "发现问题",
    "Tools": "工具",
    "Prompts": "提示词",
    "Caching": "缓存",
    "Alerts": "告警",
    "Tag Management": "标签管理",
    "Tags": "标签",
    "Vector Stores": "向量库",
    "Search Tools": "搜索工具",
    "Settings": "设置",
    "Admin Panel": "管理面板",
    "Admin Settings": "管理设置",
    "General Settings": "常规设置",
    "UI Theme": "界面主题",
    "Theme": "主题",
    "SSO Settings": "SSO 设置",
    "SSO": "单点登录",
    "Router Settings": "路由设置",
    "Logging & Alerts": "日志与告警",
    "API Reference": "API 参考",
    "Documentation": "文档",
    "Docs": "文档",
    "Support": "支持",
    "Feedback": "反馈",
    "Logout": "退出登录",
    "Sign Out": "退出登录",
    "Log Out": "退出登录",
    "Sign In": "登录",
    "Login": "登录",
    "Login with SSO": "使用 SSO 登录",
    "Sign in with SSO": "使用 SSO 登录",
    "Create New Key": "新建密钥",
    "Generate Key": "生成密钥",
    "Create Key": "创建密钥",
    "Add Model": "添加模型",
    "Add New Model": "新增模型",
    "Create Team": "创建团队",
    "Add Team": "添加团队",
    "Invite User": "邀请用户",
    "Add User": "添加用户",
    "Create User": "创建用户",
    "Create Budget": "创建预算",
    "Create Organization": "创建组织",
    "Create Guardrail": "创建护栏",
    "Add MCP Server": "添加 MCP 服务",
    "New Eval": "新建评测",
    "New Dataset": "新建数据集",
    "New conversation": "新建对话",
    "Edit": "编辑",
    "Delete": "删除",
    "Remove": "移除",
    "Save": "保存",
    "Save Changes": "保存修改",
    "Cancel": "取消",
    "Confirm": "确认",
    "Submit": "提交",
    "Apply": "应用",
    "Reset": "重置",
    "Refresh": "刷新",
    "Refresh traces": "刷新追踪",
    "Search": "搜索",
    "Filter": "筛选",
    "Clear": "清空",
    "Clear Filters": "清除筛选",
    "Export": "导出",
    "Export CSV": "导出 CSV",
    "Import": "导入",
    "Download": "下载",
    "Upload": "上传",
    "Copy": "复制",
    "Copied!": "已复制！",
    "Copied": "已复制",
    "Close": "关闭",
    "Close (Esc)": "关闭 (Esc)",
    "Back": "返回",
    "Next": "下一步",
    "Previous": "上一步",
    "Done": "完成",
    "View": "查看",
    "View All": "查看全部",
    "Details": "详情",
    "Actions": "操作",
    "More": "更多",
    "Enable": "启用",
    "Disable": "禁用",
    "Enabled": "已启用",
    "Disabled": "已禁用",
    "Test Connection": "测试连接",
    "Regenerate Key": "重新生成密钥",
    "Block Key": "封禁密钥",
    "Unblock Key": "解封密钥",
    "Revoke": "吊销",
    "Name": "名称",
    "ID": "ID",
    "Key ID": "密钥 ID",
    "Key Alias": "密钥别名",
    "Key Name": "密钥名称",
    "Key Hash": "密钥哈希",
    "Alias": "别名",
    "Description": "描述",
    "Status": "状态",
    "Role": "角色",
    "Email": "邮箱",
    "User": "用户",
    "User ID": "用户 ID",
    "User Email": "用户邮箱",
    "Team": "团队",
    "Team ID": "团队 ID",
    "Team Name": "团队名称",
    "Team Alias": "团队别名",
    "Organization": "组织",
    "Provider": "提供商",
    "Model": "模型",
    "Model Name": "模型名称",
    "Public Model Name": "对外模型名",
    "LiteLLM Model Name": "LiteLLM 模型名",
    "Endpoint": "端点",
    "API Base": "API 地址",
    "API Key": "API 密钥",
    "Created At": "创建时间",
    "Updated At": "更新时间",
    "Expires": "过期时间",
    "Expires At": "过期时间",
    "Never": "永不过期",
    "Duration": "耗时",
    "Latency": "延迟",
    "Priority": "优先级",
    "Mode": "模式",
    "Type": "类型",
    "Metadata": "元数据",
    "Members": "成员",
    "Permissions": "权限",
    "Attributes": "属性",
    "Columns": "列显示",
    "Fields": "字段",
    "Context": "上下文",
    "Input": "输入",
    "Output": "输出",
    "Input price": "输入单价",
    "Output price": "输出单价",
    "Max output": "最大输出",
    "Spend": "花费",
    "Total Spend": "总花费",
    "Max Budget": "最大预算",
    "Budget": "预算",
    "Reset Budget": "预算重置周期",
    "Budget Duration": "预算周期",
    "Remaining Budget": "剩余预算",
    "Cost": "费用",
    "Flat Cost": "固定费用",
    "Tokens": "Token 数",
    "Total Tokens": "总 Token 数",
    "Prompt Tokens": "输入 Token",
    "Completion Tokens": "输出 Token",
    "Input Tokens": "输入 Token",
    "Output Tokens": "输出 Token",
    "Cached Tokens": "缓存 Token",
    "Requests": "请求数",
    "Total Requests": "总请求数",
    "Successful Requests": "成功请求",
    "Failed Requests": "失败请求",
    "Daily spend": "每日花费",
    "Daily tokens": "每日 Token",
    "Daily requests": "每日请求",
    "Rate limit": "速率限制",
    "Rate Limits": "速率限制",
    "Max Parallel Requests": "最大并发请求",
    "TPM": "每分钟 Token (TPM)",
    "RPM": "每分钟请求 (RPM)",
    "DAU": "日活跃用户 (DAU)",
    "MAU": "月活跃用户 (MAU)",
    "Overview": "概览",
    "Analytics": "分析",
    "Quality": "质量",
    "Complexity": "复杂度",
    "Invocations": "调用次数",
    "Active": "运行中",
    "Inactive": "未激活",
    "Success": "成功",
    "Failed": "失败",
    "Error": "错误",
    "Errors": "错误",
    "No errors": "无错误",
    "Pending": "等待中",
    "Queued": "排队中",
    "Running": "执行中",
    "Completed": "已完成",
    "Cancelled": "已取消",
    "Expired": "已过期",
    "Blocked": "已封禁",
    "Fixed": "已修复",
    "Healthy": "健康",
    "Unhealthy": "异常",
    "High": "高",
    "Medium": "中",
    "Low": "低",
    "All": "全部",
    "All status": "全部状态",
    "All agents": "全部智能体",
    "All priorities": "全部优先级",
    "All Models": "全部模型",
    "All Teams": "全部团队",
    "All Users": "全部用户",
    "Custom": "自定义",
    "Other": "其他",
    "Default": "默认",
    "Optional": "可选",
    "Required": "必填",
    "Yes": "是",
    "No": "否",
    "None": "无",
    "Unknown": "未知",
    "Loading...": "加载中...",
    "Loading": "加载中",
    "No data": "暂无数据",
    "No data available": "暂无数据",
    "No results found": "未找到匹配结果",
    "No datasets yet": "暂无数据集",
    "No evals yet": "暂无评测",
    "No feedback yet": "暂无反馈",
    "No signals detected": "未检测到异常信号",
    "Last hour": "最近 1 小时",
    "Last 6 hours": "最近 6 小时",
    "Last 24 hours": "最近 24 小时",
    "Last 24h": "最近 24 小时",
    "Last 7 days": "最近 7 天",
    "Last 7d": "最近 7 天",
    "Last 30 days": "最近 30 天",
    "Last 30d": "最近 30 天",
    "Today": "今天",
    "Yesterday": "昨天",
    "This Week": "本周",
    "This Month": "本月",
    "Select Date Range": "选择时间范围",
    "Date Range": "时间范围",
    "Start Date": "开始日期",
    "End Date": "结束日期",
    "Proxy Admin": "代理管理员",
    "Internal User": "内部用户",
    "Internal User (Viewer)": "内部用户（只读）",
    "Admin": "管理员",
    "Viewer": "只读成员",
    "Member": "成员",
    "Allowed Models": "允许的模型",
    "Allowed Routes": "允许的路由",
    "Owned By": "归属",
    "Created By": "创建人",
    "Model List": "模型列表",
    "Add Key": "添加密钥",
    "Key Details": "密钥详情",
    "Virtual Key Details": "虚拟密钥详情",
    "Model Settings": "模型设置",
    "Advanced Settings": "高级设置",
    "Security Settings": "安全设置",
    "Save Key": "保存密钥",
    "Delete Key": "删除密钥",
    "Delete Model": "删除模型",
    "Delete Team": "删除团队",
    "Delete User": "删除用户",
    "Edit Key": "编辑密钥",
    "Edit Model": "编辑模型",
    "Edit Team": "编辑团队",
    "Edit User": "编辑用户",
    "Spend Logs": "花费日志",
    "View Logs": "查看日志",
    "Show": "显示",
    "Hide": "隐藏",
    "Expand": "展开",
    "Collapse": "收起",
    "Copy request ID": "复制请求 ID",
    "Copy trace ID": "复制追踪 ID",
    "Copy span ID": "复制 Span ID",
    "Copy case ID": "复制案例 ID",
    "Copy dataset ID": "复制数据集 ID",
    "Copy run ID": "复制运行 ID",
    "Copy for agent": "复制给智能体",
    "Reasoning": "推理",
    "Non-reasoning": "非推理",
    "Adaptive": "自适应",
    "LiteLLM gateway": "LiteLLM 网关",
    "LiteLLM Proxy": "LiteLLM 代理",
    "LiteLLM Admin": "LiteLLM 管理台",
    "Open Source": "开源版",
    "Enterprise": "企业版",
    "Upgrade": "升级",
    "Search models...": "搜索模型...",
    "Search keys...": "搜索密钥...",
    "Search teams...": "搜索团队...",
    "Search users...": "搜索用户...",
    "Search...": "搜索...",
    "Select a model": "选择模型",
    "Select a team": "选择团队",
    "Select a user": "选择用户",
    "Select provider": "选择提供商",
    "Enter key alias": "输入密钥别名",
    "Enter model name": "输入模型名称",
    "Test your API key": "测试你的 API 密钥",
    "Send Message": "发送消息",
    "Type a message...": "输入消息...",
    "AI GATEWAY": "AI 网关",
    "AI Gateway": "AI 网关",
    "OBSERVABILITY": "可观测性",
    "Observability": "可观测性",
    "ACCESS CONTROL": "访问控制",
    "Access Control": "访问控制",
    "DEVELOPER TOOLS": "开发者工具",
    "Developer Tools": "开发者工具",
    "SETTINGS": "设置",
    "Aria Agent": "Aria 助手",
    "Ask Aria...": "向 Aria 提问...",
    "Playground": "测试演练场",
    "API Playground": "API 演练场",
    "Agentic": "智能体能力",
    "Workflow Runs": "工作流运行",
    "Memory": "记忆",
    "Skills Hub": "技能广场",
    "Policies": "策略管理",
    "Tool Policies": "工具策略",
    "Model Leaderboard": "模型排行榜",
    "Cost Optimization": "成本优化",
    "Lens": "Lens 洞察",
    "Guardrails Monitor": "护栏监控",
    "Projects": "项目",
    "AI Hub": "AI 资源中心",
    "Learning Resources": "学习资源",
    "Response Cache": "响应缓存",
    "Experimental": "实验功能",
    "Cost Tracking": "成本追踪",
    "Telemetry": "遥测统计",
    "LiteLLM home": "LiteLLM 首页",
    "Search or jump to...": "搜索或跳转...",
    "Search or jump to…": "搜索或跳转…",
    "Press": "按",
    "to search or jump to a page": "搜索或跳转页面",
    "Command palette": "命令面板",
    "Search for a page, an action or a virtual key": "搜索页面、操作或虚拟密钥",
    "Search pages and actions…": "搜索页面与操作…",
    "Search keys by alias or ID…": "按别名或 ID 搜索密钥…",
    "Search virtual keys": "搜索虚拟密钥",
    "Find a key by alias or ID": "按别名或 ID 查找密钥",
    "Recent keys": "最近使用的密钥",
    "No recent keys": "暂无最近密钥",
    "Searching…": "搜索中…",
    "Deployment alert": "部署提醒",
    "Review": "查看",
    "Environment-credential login is enabled": "已启用环境变量凭据登录",
    "No Redis configured": "未配置 Redis",
    "Detailed debug logging is on": "已开启详细调试日志",
    "Dismiss banner": "关闭提示",
    "What would you like to know?": "你想了解什么？",
    "Ask about gateway usage": "询问网关用量与运行情况",
    "Ask about your usage": "询问你的使用情况",
    "Manage your gateway · Changes require approval": "管理你的网关 · 变更需经确认",
    "Suggested questions": "推荐问题",
    "Spend overview": "花费概览",
    "Cost by model": "按模型看成本",
    "Find savings": "寻找省钱空间",
    "Create New Virtual Key": "新建虚拟密钥",
    "What's new in LiteLLM?": "LiteLLM 最新动态",
    "Leaderboard": "排行榜",
    "Updates": "更新动态",
    "No posts yet": "暂无动态",
    "Failed to load posts": "加载动态失败",
    "Failed to load usage": "加载用量失败",
    "Retry": "重试",
    "Try again": "重试",
    "Thanks for using LiteLLM!": "感谢使用 LiteLLM！",
    "Tier": "版本等级",
    "Standard": "标准版",
    "Premium": "商业版",
    "Language": "语言",
    "Change Password": "修改密码",
    "Copy email": "复制邮箱",
    "Copy user ID": "复制用户 ID",
    "Hide New Feature Indicators": "隐藏新功能提示",
    "Hide All Prompts": "隐藏所有提示",
    "Hide Blog Posts": "隐藏博客动态",
    "Hide Bouncing Icon": "隐藏跳动图标",
    "Unknown role": "未知角色",
    "Personal": "个人",
    "Model Management": "模型管理",
    "Add and manage models for the proxy": "为代理网关添加与管理模型",
    "Deployed Models": "已部署模型",
    "Auto-Routers": "自动路由",
    "Auto routers": "自动路由",
    "Add Auto Router": "新增自动路由",
    "Delete Auto Router": "删除自动路由",
    "No auto routers yet": "暂无自动路由",
    "Loading auto routers…": "正在加载自动路由…",
    "LLM Credentials": "LLM 凭据",
    "Pass-Through Endpoints": "透传端点",
    "Health Status": "健康状态",
    "Model Health Status": "模型健康状态",
    "Model Retry Settings": "模型重试设置",
    "Model Group Alias": "模型组别名",
    "Price Data Management": "价格数据管理",
    "Reload Price Data": "重新加载价格数据",
    "Refresh models": "刷新模型",
    "Search model names...": "搜索模型名称...",
    "Search model names…": "搜索模型名称…",
    "Current Team Models": "当前团队模型",
    "All Proxy Models": "全部代理模型",
    "All Team Models": "全部团队模型",
    "Filters": "筛选",
    "Model ID": "模型 ID",
    "Model Information": "模型信息",
    "Credentials": "凭据",
    "Defined in config": "在配置文件中定义",
    "Manual": "手动配置",
    "Costs": "费用",
    "Rows per page": "每页行数",
    "No models found": "未找到模型",
    "Loading models…": "正在加载模型…",
    "Clear Selection": "清空选择",
    "Run Selected Checks": "检测选中项",
    "Run All Checks": "检测全部",
    "Run Health Check": "运行健康检查",
    "Re-run Health Check": "重新检测",
    "Last Check": "上次检测",
    "Last Success": "上次成功",
    "Error Details": "错误详情",
    "Response Details": "响应详情",
    "Health check failed": "健康检查失败",
    "Health check passed successfully": "健康检查通过",
    "Check in progress...": "正在检测...",
    "Checking...": "检测中...",
    "Store Model in DB": "将模型存入数据库",
    "Routes to": "路由至",
    "Default model": "默认模型",
    "Created": "创建时间",
    "Public Name": "对外名称",
    "LiteLLM Model": "LiteLLM 模型",
    "Input Cost": "输入单价",
    "Output Cost": "输出单价",
    "Max Tokens": "最大 Token",
    "Context Window": "上下文窗口",
    "Test Model": "测试模型",
    "Manage virtual keys for API access and authentication": "管理用于 API 访问与鉴权的虚拟密钥",
    "Interactive playground for testing LLM requests": "用于测试大模型请求的交互式演练场",
    "Configure and manage LLM models and endpoints": "配置与管理大模型及端点",
    "Create and manage AI agents": "创建与管理 AI 智能体",
    "Manage agentic resources: agents, workflow runs, and memory": "管理智能体资源：智能体、工作流与记忆",
    "Configure Model Context Protocol servers": "配置模型上下文协议（MCP）服务",
    "Set up content moderation and safety guardrails": "配置内容审核与安全护栏",
    "Define access control and usage policies": "定义访问控制与使用策略",
    "Configure RAG search and retrieval tools": "配置 RAG 搜索与检索工具",
    "Configure tool use policies and permissions": "配置工具使用策略与权限",
    "Manage vector databases for embeddings": "管理用于向量嵌入的数据库",
    "View usage analytics and metrics": "查看用量分析与指标",
    "Review and resolve model deprecation alerts across keys and teams": "查看并处理密钥与团队的模型弃用告警",
    "Access request and response logs": "查看请求与响应日志",
    "Monitor guardrail performance and view logs": "监控安全护栏性能与日志",
    "Manage internal user accounts and permissions": "管理内部用户账号与权限",
    "Create and manage teams for access control": "创建与管理团队以控制访问权限",
    "Manage organizations and their members": "管理组织及成员",
    "Manage projects within teams": "管理团队下的项目",
    "Manage access groups for role-based permissions": "管理基于角色的访问组",
    "Set and monitor spending budgets": "设置与监控消费预算",
    "Browse API documentation and endpoints": "浏览 API 文档与端点",
    "Explore available AI models and providers": "浏览可用 AI 模型与提供商",
    "Access tutorials and documentation": "访问教程与文档",
    "Configure response caching and coordination Redis settings": "配置响应缓存与协调 Redis",
    "Set up request transformation rules": "配置请求转换规则",
    "Track and analyze API costs": "追踪与分析 API 成本",
    "Customize dashboard appearance": "自定义管理台外观",
    "Organize resources with tags": "使用标签整理资源",
    "Manage and version prompt templates": "管理与版本化提示词模板",
    "Configure routing and load balancing settings": "配置路由与负载均衡设置",
    "Set up logging and alert configurations": "配置日志与告警",
    "Access admin panel and settings": "访问管理面板与设置",
    "Overall": "总览",
    "Prompt Compression": "提示词压缩",
    "Prompt Caching": "提示词缓存",
    "Global View": "全局视图",
    "My Usage": "我的用量",
    "Tag": "标签",
    "Model Activity": "模型活跃度",
    "Spend by Team": "按团队花费",
    "Spend by Model": "按模型花费",
    "Spend by Key": "按密钥花费",
    "Top Models": "热门模型",
    "Top Users": "活跃用户",
    "Top Teams": "活跃团队",
    "Cache Hits": "缓存命中",
    "Cache Hit Rate": "缓存命中率",
    "Request ID": "请求 ID",
    "Session ID": "会话 ID",
    "Trace ID": "追踪 ID",
    "Start Time": "开始时间",
    "End Time": "结束时间",
    "Response Time": "响应耗时",
    "Time to First Token": "首 Token 延迟",
    "Unnamed key": "未命名密钥",
    "Loading keys...": "正在加载密钥...",
    "No virtual key assigned to this agent.": "该智能体尚未分配虚拟密钥。",
    "Open": "打开",
    "Run": "运行",
    "Run now": "立即运行",
    "Run details": "运行详情",
    "Inspect": "查看详情",
    "Reload": "重新加载",
    "Continue": "继续",
    "Unavailable": "不可用",
    "Not set": "未设置",
    "Check configuration": "检查配置",
    "Beta": "测试版",
    "New": "新",
    "Admin Viewer": "只读管理员",
    "Org Admin": "组织管理员",
    "App Owner": "应用负责人",
    "Key Prefix": "密钥前缀",
    "Token": "令牌",
    "Secret Key": "密钥",
    "Edit Budget": "编辑预算",
    "Delete Budget": "删除预算",
    "Reset Settings": "重置设置",
    "All Organizations": "全部组织",
    "All Projects": "全部项目",
    "All Tags": "全部标签",
    "No results": "暂无结果",
    "No logs found": "暂无日志",
    "No keys found": "暂无密钥",
    "No teams found": "暂无团队",
    "No users found": "暂无用户",
    "No organizations found": "暂无组织",
    "No budgets found": "暂无预算",
    "No alerts found": "暂无告警",
    "Last Updated": "最后更新",
    "Version": "版本",
    "What's new": "最新动态",
    "Notifications": "通知",
    "Announcements": "公告",
    "View model deprecations": "查看模型弃用提醒",
    "Model deprecations": "模型弃用提醒",
    "Model migrations across your keys and teams.": "密钥与团队涉及的模型迁移提醒。",
    "LiteLLM Auto Router": "LiteLLM 自动路由",
    "Route every request to the cheapest model that can handle it, no prompt changes needed.": "将每个请求自动路由到能胜任且成本最低的模型，无需修改提示词。",
    "Read the docs": "查看文档",
    "Mark as read": "标为已读",
    "View release notes": "查看更新日志",
    "Releases": "版本发布",
    "Blog": "博客",
    "Latest posts": "最新文章",
    "Loading posts…": "正在加载文章…",
    "Retry loading posts": "重试加载文章",
    "Help and resources": "帮助与资源",
    "Deployment health": "部署健康度",
    "Warnings about how this proxy is deployed": "当前代理部署配置提醒",
    "Critical": "严重",
    "Warnings": "警告",
    "Snooze": "稍后提醒",
    "Snooze for 1 day": "暂停提醒 1 天",
    "Snooze for 7 days": "暂停提醒 7 天",
    "Snooze for 30 days": "暂停提醒 30 天",
    "Ignore forever": "永久忽略",
    "Restore": "恢复",
    "Snoozed": "已暂停",
    "Ignored": "已忽略",
    "No active warnings": "当前无告警",
    "Snoozed and ignored warnings are listed below": "已暂停或忽略的告警显示在下方",
    "Deployment warnings show up here when this proxy’s setup needs attention": "当代理部署配置需要关注时，告警会显示在这里",
    "Deployment warnings show up here when this proxy's setup needs attention": "当代理部署配置需要关注时，告警会显示在这里",
    "Could not load deployment warnings": "无法加载部署告警",
    "Loading deployment warnings": "正在加载部署告警",
    "Ignored and snoozed": "已忽略与已暂停",
    "Anyone with": "任何拥有",
    "(or the master key, when": "（或未设置密码时持有主密钥，即",
    "is unset) can sign in as a proxy admin with a shared static secret. Create a regular admin account with its own password, then set": "未配置）的用户都可用静态共享凭据登录管理员后台。建议先用独立密码/SSO 登录，再设置",
    "Decision models are now supported": "现已支持决策模型",
    "How to call them": "查看调用方式",
    "Supported providers": "支持的提供商",
    "Try decision models": "试用决策模型",
    "Call them at": "可通过",
    "or": "或",
    ", or try them in the Decisions playground.": "调用，或在决策演练场中试用。",
    "Model Access Group Budgets": "模型访问组预算",
    "Virtual Keys page.": "虚拟密钥页面。"
  },
  "patterns": [
    {
      "regex": "^Last (\\d+) hours?$",
      "replace": "最近 $1 小时"
    },
    {
      "regex": "^Last (\\d+) days?$",
      "replace": "最近 $1 天"
    },
    {
      "regex": "^Last (\\d+) minutes?$",
      "replace": "最近 $1 分钟"
    },
    {
      "regex": "^Showing (\\d+)\\s*(?:to|-)\\s*(\\d+) of (\\d+)(?: results| items| entries)?$",
      "replace": "显示第 $1–$2 条，共 $3 条"
    },
    {
      "regex": "^Page (\\d+) of (\\d+)$",
      "replace": "第 $1 / $2 页"
    },
    {
      "regex": "^(\\d+) selected$",
      "replace": "已选 $1 项"
    },
    {
      "regex": "^(\\d+) models?$",
      "replace": "$1 个模型"
    },
    {
      "regex": "^(\\d+) keys?$",
      "replace": "$1 个密钥"
    },
    {
      "regex": "^(\\d+) users?$",
      "replace": "$1 位用户"
    },
    {
      "regex": "^(\\d+) teams?$",
      "replace": "$1 个团队"
    },
    {
      "regex": "^To access these models, create a Virtual Key.*$",
      "replace": "如需访问这些模型，请创建未限定模型的虚拟密钥，或为团队/密钥分配对应模型。"
    },
    {
      "regex": "^Last Refreshed: (.+)$",
      "replace": "上次刷新：$1"
    },
    {
      "regex": "^No results for [“\"'](.+)[”\"']$",
      "replace": "未找到“$1”的相关结果"
    },
    {
      "regex": "^(\\d+)\\s+rows?$",
      "replace": "$1 行"
    },
    {
      "regex": "^LiteLLM v(.+) is available$",
      "replace": "LiteLLM v$1 新版本可用"
    },
    {
      "regex": "^View all (\\d+)$",
      "replace": "查看全部 $1 条"
    },
    {
      "regex": "^(\\d+) active warnings?$",
      "replace": "$1 条活跃告警"
    },
    {
      "regex": "^Notifications, (\\d+) unread$",
      "replace": "通知（$1 条未读）"
    },
    {
      "regex": "^Until (.+)$",
      "replace": "截至 $1"
    }
  ]
};
  const EXACT = DICT.exact || {};
  const EXACT_LOWER = Object.create(null);
  for (const [k, v] of Object.entries(EXACT)) {
    EXACT_LOWER[k.toLowerCase()] = v;
  }
  const PATTERNS = (DICT.patterns || []).map((p) => ({
    re: new RegExp(p.regex, 'i'),
    replace: p.replace,
  }));

  const SKIP_TEXT_TAGS = new Set([
    'CODE',
    'PRE',
    'SCRIPT',
    'STYLE',
    'TEXTAREA',
    'INPUT',
    'NOSCRIPT',
    'SVG',
    'PATH',
    'MATH',
  ]);
  const SKIP_ATTR_TAGS = new Set([
    'CODE',
    'PRE',
    'SCRIPT',
    'STYLE',
    'NOSCRIPT',
    'SVG',
    'PATH',
    'MATH',
  ]);
  const ATTRS = ['placeholder', 'title', 'aria-label'];
  const origText = new WeakMap();
  const origAttrs = new WeakMap();

  let enabled = true;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === '0' || saved === 'false') enabled = false;
  } catch (_) {}

  function shouldSkipString(s) {
    if (!s || s.length > 180) return true;
    if (/^sk-[A-Za-z0-9_-]{8,}/.test(s)) return true;
    if (/^https?:\/\//.test(s)) return true;
    if (/^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(s)) return true;
    if (/^[\d.,$¥€£%:\-\s/T]+Z?$/.test(s)) return true;
    if (/@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(s)) return true;
    return false;
  }

  function translateString(raw) {
    if (!raw) return null;
    const trimmed = raw.trim();
    if (!trimmed || shouldSkipString(trimmed)) return null;

    let hit = EXACT[trimmed];
    if (hit === undefined) {
      hit = EXACT_LOWER[trimmed.toLowerCase()];
    }
    if (hit === undefined) {
      for (const p of PATTERNS) {
        if (p.re.test(trimmed)) {
          hit = trimmed.replace(p.re, p.replace);
          break;
        }
      }
    }
    if (hit === undefined || hit === trimmed) return null;
    const lead = raw.slice(0, raw.indexOf(trimmed));
    const tail = raw.slice(raw.indexOf(trimmed) + trimmed.length);
    return lead + hit + tail;
  }

  function isSkippedForText(el) {
    let cur = el;
    while (cur && cur.nodeType === 1) {
      if (SKIP_TEXT_TAGS.has(cur.tagName)) return true;
      if (cur.hasAttribute && (cur.hasAttribute('data-no-i18n') || cur.id === 'litellm-zh-toggle')) {
        return true;
      }
      if (cur.isContentEditable) return true;
      cur = cur.parentElement;
    }
    return false;
  }

  function isSkippedForAttr(el) {
    let cur = el;
    while (cur && cur.nodeType === 1) {
      if (SKIP_ATTR_TAGS.has(cur.tagName)) return true;
      if (cur.hasAttribute && (cur.hasAttribute('data-no-i18n') || cur.id === 'litellm-zh-toggle')) {
        return true;
      }
      cur = cur.parentElement;
    }
    return false;
  }

  function processTextNode(node) {
    const parent = node.parentElement;
    if (!parent || isSkippedForText(parent)) return;

    const current = node.nodeValue;
    if (!origText.has(node)) {
      origText.set(node, current);
    } else if (enabled) {
      const prevOrig = origText.get(node);
      const prevTranslated = translateString(prevOrig);
      if (current !== prevOrig && current !== prevTranslated) {
        origText.set(node, current);
      }
    } else {
      origText.set(node, current);
    }

    const base = origText.get(node);
    if (enabled) {
      const next = translateString(base);
      if (next !== null && node.nodeValue !== next) {
        node.nodeValue = next;
      }
    } else if (node.nodeValue !== base) {
      node.nodeValue = base;
    }
  }

  function processElementAttrs(el) {
    if (!el || el.nodeType !== 1 || isSkippedForAttr(el)) return;
    let map = origAttrs.get(el);
    for (const attr of ATTRS) {
      if (!el.hasAttribute(attr)) continue;
      const val = el.getAttribute(attr);
      if (!map) {
        map = Object.create(null);
        origAttrs.set(el, map);
      }
      if (!(attr in map)) {
        map[attr] = val;
      } else if (enabled) {
        const prevTrans = translateString(map[attr]);
        if (val !== map[attr] && val !== prevTrans) {
          map[attr] = val;
        }
      } else {
        map[attr] = val;
      }

      const base = map[attr];
      if (enabled) {
        const next = translateString(base);
        if (next !== null && val !== next) el.setAttribute(attr, next);
      } else if (val !== base) {
        el.setAttribute(attr, base);
      }
    }
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) {
      processTextNode(root);
      return;
    }
    if (root.nodeType !== 1 && root.nodeType !== 9) return;
    const base = root.nodeType === 9 ? root.body : root;
    if (!base) return;
    if (root.nodeType === 1) processElementAttrs(root);

    const walker = document.createTreeWalker(base, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeType === 3) processTextNode(node);
      else if (node.nodeType === 1) processElementAttrs(node);
    }
  }

  function updateToggleButton(btn) {
    btn.textContent = enabled ? '中文 / EN' : 'EN / 中文';
    btn.title = enabled ? '点击切换回英文原版界面' : '点击切换为中文界面';
  }

  function mountToggle() {
    if (document.getElementById('litellm-zh-toggle') || !document.body) return;
    const btn = document.createElement('button');
    btn.id = 'litellm-zh-toggle';
    btn.type = 'button';
    btn.setAttribute('data-no-i18n', '1');
    btn.style.cssText = [
      'position:fixed',
      'right:14px',
      'bottom:14px',
      'z-index:2147483000',
      'padding:5px 10px',
      'border-radius:999px',
      'border:1px solid rgba(128,128,128,0.35)',
      'background:rgba(255,255,255,0.88)',
      'color:#1f2937',
      'font:500 12px/1 system-ui,-apple-system,sans-serif',
      'backdrop-filter:blur(6px)',
      'cursor:pointer',
      'box-shadow:0 2px 8px rgba(0,0,0,0.08)',
      'opacity:0.75',
      'transition:opacity 0.15s ease',
    ].join(';');
    btn.addEventListener('mouseenter', () => { btn.style.opacity = '1'; });
    btn.addEventListener('mouseleave', () => { btn.style.opacity = '0.75'; });
    btn.addEventListener('click', () => {
      enabled = !enabled;
      try { localStorage.setItem(STORAGE_KEY, enabled ? '1' : '0'); } catch (_) {}
      updateToggleButton(btn);
      walk(document.body);
    });
    updateToggleButton(btn);
    document.body.appendChild(btn);
  }

  let scheduled = false;
  const pending = new Set();

  function flush() {
    scheduled = false;
    const nodes = Array.from(pending);
    pending.clear();
    for (const n of nodes) {
      if (n.isConnected) walk(n);
    }
  }

  function schedule(node) {
    if (!node) return;
    pending.add(node);
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(flush);
    }
  }

  function start() {
    if (!document.body) {
      document.addEventListener('DOMContentLoaded', start, { once: true });
      return;
    }
    mountToggle();
    walk(document.body);

    const observer = new MutationObserver((mutations) => {
      if (!enabled) return;
      for (const m of mutations) {
        if (m.type === 'characterData') {
          schedule(m.target);
        } else if (m.type === 'attributes') {
          schedule(m.target);
        } else {
          for (const node of m.addedNodes) schedule(node);
        }
      }
    });
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS,
    });
  }

  start();
})();
