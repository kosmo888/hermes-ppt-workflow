---
name: hermes-ppt-workflow
description: 六步 PPT 生成工作流（受 Codex PPT Skill ⭐2,542 启发）：大纲→风格→样张→子agent并行生成→组装PPTX→演讲稿备注。零外部API依赖，基于PptxGenJS直接生成可编辑PPTX，支持10种内置风格+自定风格，中文原生支持。
category: creative
version: 1.2.0
tags: [ppt, presentation, pptx, slides, deck, workflow, chinese]
triggers:
  - "做PPT"
  - "生成演示文稿"
  - "把文章转成PPT"
  - "做一份幻灯片"
  - "制作演示文档"
  - "PPT"
  - "deck"
author: kosmo888
source: https://github.com/kosmo888/hermes-ppt-workflow
license: MIT
prerequisites:
  commands: [node, python3]
config:
  setup:
    - mkdir -p /home/agent/.hermes/skills/hermes-ppt-workflow/{slides,references,templates}
    - cd /home/agent/.hermes/skills/creative/hermes-ppt-workflow/slides && npm init -y && npm install pptxgenjs 2>/dev/null
    - python3 -m venv /home/agent/.hermes/skills/hermes-ppt-workflow/.venv
    - /home/agent/.hermes/skills/hermes-ppt-workflow/.venv/bin/pip install python-pptx markitdown 2>/dev/null
---

# Hermes PPT Workflow

> **受 [ningzimu/codex-ppt-skill](https://github.com/ningzimu/codex-ppt-skill) ⭐2,542 启发**  
> 但走 Hermes 原生 PptxGenJS 路线——直接生成**可编辑PPTX**，不走图片中间环节，不用任何外部生图API，完全免费。

## 核心理念

不是"点一下出一个20页的PPT"，而是把AI做PPT变成一个**可控的真实工作流**：

**先确定结构 → 再确定风格 → 再确认样张 → 最后批量生成和自检**

## 六步工作流

### 第一步：理解内容（Read & Plan）
- 读取用户提供的文章、论文、报告、Markdown或链接
- 识别主题、受众、目标、页数（默认8-12页）
- 生成初步大纲供用户确认

### 第二步：确认视觉风格（Style）
从以下 **10 种内置风格** 中选择，或上传参考图片自定义：

| 风格 | 适合场景 | 色系 | 
|------|----------|------|
| **清爽专业风** 🏆推荐 | 通用商务汇报 | 蓝+灰+白 |
| **科研答辩风** | 论文答辩、学术汇报 | 深蓝+白+金 |
| **电子墨水杂志风** | 知识分享、技术文章 | 暖白+墨蓝+棕 |
| **数据仪表盘风** | 数据分析报告 | 深色+霓虹 |
| **手绘技术解释风** | 技术分享、教程 | 白板+手写感 |
| **创意杂志风** | 创意提案、品牌展示 | 撞色+大标题 |
| **麦肯锡风格** | 战略咨询、商业分析 | 深蓝+灰+蓝绿 |
| **温暖手工风** | 活动总结、团队分享 | 暖色+柔和 |
| **复古扁平插画风** | 轻松主题、故事化内容 | 复古色+圆润 |
| **极简暗色风** | 科技发布会、产品演示 | 深色底+亮色字 |

### 第三步：确认样张（Sample）
- 只生成 **1 页样张**，让用户确认文字、版式和风格
- 样张确认前不进行批量生成，避免大返工

### 第四步：确认大纲 + 演讲稿（Outline & Speech）
- 基于确认的风格和样张，完成每页的详细大纲
- 生成 `speech.md` — 每页的演讲备注文本

### 第五步：子 Agent 并行生成每页（Generate）
- 样张确认后，每页交由独立子 agent (`delegate_task`) 生成
- 每个子 agent 根据 pageType（cover/toc/content/section-divider/summary）选择合适的布局
- 每个子 agent 自动自检：文字溢出、内容完整性、风格一致性

### 第六步：组装 + QA（Assemble & Verify）
- 编译所有 slide JS → 生成 .pptx
- QA 检查：每页存在、文字无溢出、备注写入、图片嵌入
- 输出最终文件路径

## 快速开始

```bash
# 1. 初始化依赖（首次使用）
cd /home/agent/.hermes/skills/creative/hermes-ppt-workflow/slides
npm init -y && npm install pptxgenjs

# 2. 加载 skill
# 在 Hermes 中说：
# "加载 hermes-ppt-workflow，把这篇 README 做成 8 页清爽专业风 PPT"

# 3. 跟 skill 交互完成六步流程
```

## 输出结构

```
/hermes-ppt-output/<project-name>/
├── outline.md                          # 确认的大纲
├── speech.md                           # 演讲稿（写入每页备注）
├── deck_spec.json                      # 配置：风格、主题色、后端
├── slides/
│   ├── slide-01.js                     # 每页 JS 模块
│   ├── slide-02.js
│   ├── ...
│   ├── compile.js                      # 编译脚本
│   ├── imgs/                           # 引用的图片
│   └── output/
│       └── presentation.pptx           # 最终产物
```

## 主题色系统

| Key | 用途 | 示例 |
|-----|------|------|
| `theme.primary` | 最深色 — 标题、强调 | `"1a365d"` |
| `theme.secondary` | 深色 — 正文、次要 | `"2d5a87"` |
| `theme.accent` | 中色调 — 高亮、图标 | `"e8a838"` |
| `theme.light` | 浅色 — 卡片背景 | `"e2e8f0"` |
| `theme.bg` | 背景色 | `"f7fafc"` |
| `theme.surface` | 表面色（卡片、容器） | `"ffffff"` |
| `theme.text` | 文字色 | `"1a202c"` |
| `theme.muted` | 弱化文字 | `"718096"` |

## Hermes 子 Agent 并行策略

```javascript
// compile.js — 标准模板
const pptxgen = require('pptxgenjs');
const pres = new pptxgen();
pres.layout = 'LAYOUT_16x9';
pres.defineSlideMaster({ title: 'MASTER', background: { color: "f7fafc" } });

const theme = {
  primary: "1a365d", secondary: "2d5a87", accent: "e8a838",
  light: "e2e8f0", bg: "f7fafc", surface: "ffffff",
  text: "1a202c", muted: "718096"
};

for (let i = 1; i <= 12; i++) {
  const num = String(i).padStart(2, '0');
  const slideModule = require(`./slide-${num}.js`);
  slideModule.createSlide(pres, theme);
}

pres.writeFile({ fileName: './output/presentation.pptx' })
  .then(() => console.log('✅ Done'))
  .catch(err => console.error('❌', err));
```

## 每页 JS 模块标准格式

```javascript
// slide-01.js
const pptxgen = require("pptxgenjs");

const slideConfig = {
  type: 'cover',
  index: 1,
  title: '演示标题',
  subtitle: '副标题',
  speaker: '演讲人',
  date: '2026年'
};

function createSlide(pres, theme) {
  const slide = pres.addSlide();
  slide.background = { color: theme.primary };

  // 标题
  slide.addText(slideConfig.title, {
    x: 0.5, y: 1.5, w: 9, h: 1.5,
    fontSize: 48, fontFace: "Microsoft YaHei",
    color: theme.surface, bold: true, align: "center"
  });

  // 副标题
  slide.addText(slideConfig.subtitle, {
    x: 0.5, y: 3.0, w: 9, h: 0.8,
    fontSize: 24, fontFace: "Microsoft YaHei",
    color: theme.light, align: "center"
  });

  // 页码徽标（非封面页用）
  // slide.addShape(pres.shapes.OVAL, {
  //   x: 9.3, y: 5.1, w: 0.4, h: 0.4,
  //   fill: { color: theme.accent }
  // });
  // slide.addText("2", {
  //   x: 9.3, y: 5.1, w: 0.4, h: 0.4,
  //   fontSize: 12, color: "FFFFFF", bold: true, align: "center", valign: "middle"
  // });

  return slide;
}

module.exports = { createSlide, slideConfig };
```

## 中文内容注意事项

1. **字体**：中文文字必须设 `fontFace: "Microsoft YaHei"`，PptxGenJS 默认 Arial 不渲染 CJK
2. **字号**：中文比英文视觉密度大，封面标题 48-60pt 足够，不用 72-120pt
3. **混合内容**：中文用 Microsoft YaHei，英文用 Arial
4. **JS 源码**：变量名/注释用 ASCII，只有 `addText()` 字符串参数放中文

## QA 检查清单

- [ ] 每页 JS 文件均导出 `createSlide(pres, theme)`
- [ ] 主题对象包含所有 8 个 key（primary, secondary, accent, light, bg, surface, text, muted）
- [ ] 中文内容均使用 Microsoft YaHei
- [ ] 非封面页有页码徽章（x: 9.3, y: 5.1）
- [ ] 文字无溢出（检查 x+w ≤ 10, y+h ≤ 5.625）
- [ ] 编译无报错
- [ ] `python -m markitdown output/presentation.pptx` 可正常提取文字
- [ ] 演讲稿备注已写入每页

## 参考文件

| 文件 | 内容 |
|------|------|
| `references/slide-types.md` | 5 种页面类型详解（Cover/TOC/Section-Divider/Content/Summary），含布局方案、字号层级、设计原则 |
| `references/清爽专业风.md` 等 10 个文件 | 每种风格的配色/字体/布局特征 |

## 参考

- [ningzimu/codex-ppt-skill](https://github.com/ningzimu/codex-ppt-skill) ⭐2,542 — 原创意来源
- [PptxGenJS 文档](https://gitbrent.github.io/PptxGenJS/) — 底层引擎
- [pptx-generator skill](https://github.com) — Hermes 原生 PPT 工具链