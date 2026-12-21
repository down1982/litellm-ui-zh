// ==UserScript==
// @name         LiteLLM 管理台汉化 (litellm-ui-zh)
// @namespace    https://github.com/down1982/litellm-ui-zh
// @version      0.1.0
// @description  Non-invasive Chinese (zh-CN) UI localization overlay for LiteLLM Proxy Admin Dashboard
// @author       down1982
// @license      MIT
// @homepageURL  https://github.com/down1982/litellm-ui-zh
// @match        *://*/ui*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

/*! litellm-ui-zh v0.1.0 | MIT License | https://github.com/down1982/litellm-ui-zh */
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
    "Type a message...": "输入消息..."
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

  const SKIP_TAGS = new Set([
    'CODE',
    'PRE',
    'SCRIPT',
    'STYLE',
    'TEXTAREA',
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
    if (!s || s.length > 120) return true;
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

  function isSkippedElement(el) {
    let cur = el;
    while (cur && cur.nodeType === 1) {
      if (SKIP_TAGS.has(cur.tagName)) return true;
      if (cur.hasAttribute && (cur.hasAttribute('data-no-i18n') || cur.id === 'litellm-zh-toggle')) {
        return true;
      }
      if (cur.isContentEditable) return true;
      cur = cur.parentElement;
    }
    return false;
  }

  function processTextNode(node) {
    const parent = node.parentElement;
    if (!parent || isSkippedElement(parent)) return;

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
    if (!el || el.nodeType !== 1 || isSkippedElement(el)) return;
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
