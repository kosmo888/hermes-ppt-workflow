# Hermes PPT Workflow

[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Hermes Agent](https://img.shields.io/badge/Hermes-Agent-orange)](https://hermes-agent.nousresearch.com)
[![Powered by PptxGenJS](https://img.shields.io/badge/Powered%20by-PptxGenJS-green)](https://gitbrent.github.io/PptxGenJS/)

> **受 [ningzimu/codex-ppt-skill](https://github.com/ningzimu/codex-ppt-skill) (⭐2,542) 启发**  
> 基于 PptxGenJS 的六步 PPT 生成工作流——直接生成**可编辑 PPTX**，零外部 API 依赖，完全免费。

## 对比 codex-ppt-skill

| 特性 | codex-ppt-skill | hermes-ppt-workflow |
|------|----------------|-------------------|
| 输出类型 | 图片式 PPT（每页一张图） | 可编辑 PPTX |
| 外部 API | 需要 gpt-image-2 / 生图 API | **零外部依赖** |
| 费用 | 按图片量计费 | **完全免费** |
| 文字可编辑 | ❌ 图片不可编辑 | ✅ 原生可编辑 |
| 演讲稿备注 | ✅ | ✅ |
| 子 agent 并行 | ✅ | ✅ |
| 中文支持 | 一般 | **原生支持** |
| 10 种风格 | ✅ 图片风格 | ✅ PPTX 主题色系统 |

## 六步工作流

1. **理解内容** — 读取文章/报告/论文/Markdown，确定主题、受众、页数
2. **确认视觉风格** — 从 10 种内置风格中选择
3. **生成样张** — 只做 1 页供确认，避免大返工
4. **确认大纲+演讲稿** — outline.md + speech.md
5. **子 agent 并行生成** — 每页独立 agent，自动自检
6. **组装+QA** — node compile.js → .pptx，验证每页

## 10 种内置风格

- 清爽专业风 — 通用商务汇报
- 科研答辩风 — 论文答辩、学术汇报
- 电子墨水杂志风 — 知识分享、深度阅读
- 数据仪表盘风 — 数据分析、KPI 汇报
- 手绘技术解释风 — 技术分享、教程
- 创意杂志风 — 创意提案、品牌展示
- 麦肯锡风格 — 战略咨询、商业分析
- 温暖手工风 — 活动总结、团队分享
- 极简暗色风 — 科技发布会、产品演示
- 复古扁平插画风 — 轻松主题、故事化

## 快速开始

```bash
# 1. 安装依赖
cd /home/agent/.hermes/skills/creative/hermes-ppt-workflow/slides
npm install pptxgenjs

# 2. 加载 skill（在 Hermes 中）
# "加载 hermes-ppt-workflow，把这篇 README 做成 8 页清爽专业风 PPT"

# 3. 按提示走完六步流程
```

## 技术架构

```
SKILL.md                    # 工作流编排
references/*.md             # 10 种风格参考
templates/compile.js        # 标准编译脚本
templates/deck_spec.json    # 配置模板
slides/
  ├── slide-XX.js           # 每页 JS 模块
  ├── compile.js            # 编译入口
  ├── imgs/                 # 图片资源
  └── output/               # 最终 PPTX
```

## 许可证

MIT © 2026 kosmo888
