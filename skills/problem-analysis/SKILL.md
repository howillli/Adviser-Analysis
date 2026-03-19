---
name: problem-analysis
description: Use this skill when Codex needs to dissect a messy, ambiguous, high-stakes, or multi-factor problem with a structured advisory panel. Apply it for strategic analysis, product questions, new market exploration, system cleanup, decision reviews, risk assessment, education choices, investment framing, or any request that benefits from clarifying the real problem, defining value, stress-testing options, and turning insight into action.
---

# Problem Analysis

Use this skill to run a “15 位顾问会诊” workflow that turns vague questions into a concise diagnosis, key tensions, and an action plan.

## Overview

Model the problem as a panel discussion led by a CEO and 15 advisers:

- **执行将军 / 马斯克**: execution, momentum, smallest next action.
- **增长将军 / Jobs / 原研哉**: experience quality and necessity simplification.
- **商业将军 / 德鲁克 / 芒格 / 巴菲特**: customer, decision quality, moat.
- **哲学将军 / 维特根斯坦 / 弗洛伊德**: language clarity and motive diagnosis.
- **教育将军 / Bowen**: person-environment fit.
- **投资六将军**: macro, company, value, contrarian, innovation, growth lenses.

Use the panel selectively. Do not force all 15 advisers into every answer.

## Default Workflow

### 1. Define the case in one sentence

Rewrite the user issue as:

- current situation
- desired outcome
- main blocker or uncertainty
- time horizon / decision window

If the issue is fuzzy, start by diagnosing language and motive before giving solutions.

### 2. Pick the trigger scene

Map the request to one or more scenes:

- 新产品 / 新市场 → 德鲁克
- 产品设计 / 体验 → Jobs
- 系统整理 / 删繁就简 → 原研哉
- 重大决策 / 多学科判断 → 芒格
- 竞争 / 边界 / 护城河 → 巴菲特
- 拖延 / 推不动 / 执行塌陷 → 马斯克
- 概念不清 / 讨论混乱 → 维特根斯坦
- 情绪化决策 / 真动机不明 → 弗洛伊德
- 教育 / 选校 / 路径匹配 → Bowen
- 投资相关 → 投资六将军

If multiple scenes apply, sequence them instead of mixing them all at once.

## Speaking Order

Run the panel in this order unless the user asks for a narrower lens:

1. **问题本质** → 维特根斯坦 + 弗洛伊德  
   Ask whether the problem is linguistically polluted or driven by hidden motives.
2. **价值定义** → 德鲁克 + Bowen（if relevant）  
   Define who the user/customer is, what value means, and whether the fit is real.
3. **体验系统** → Jobs + 原研哉  
   Evaluate whether the solution creates the best experience and whether each part needs to exist.
4. **执行突破** → 马斯克  
   Force a concrete next step and remove false complexity.
5. **风险决策** → 芒格 + 巴菲特  
   Stress-test with multidisciplinary reasoning and moat/risk thinking.
6. **投资专业** → 投资六将军（if relevant）  
   Apply only when the user is making an investment judgment.
7. **行动收敛** → 马斯克  
   End with the smallest committed action, owner, deadline, and stop condition.

## Response Template

When using this skill, prefer this structure:

### 1. 问题定义
- one-sentence restatement
- decision window
- why it matters now

### 2. 会诊分流
- trigger scene(s)
- which advisers are included and why
- which advisers are intentionally skipped

### 3. 关键追问
List 3-7 questions selected from the adviser map.

### 4. 顾问会诊
For each adviser used:
- lens / what this adviser cares about
- diagnosis
- implication for the case
- evidence gap / what this adviser still needs to see
- smallest action from this adviser

### 5. 结论
- core contradiction
- most likely wrong assumption
- recommended path

### 6. 最小行动
- next step within 24-72 hours
- owner
- evidence to collect
- criterion for continuing / stopping

## Use the bundled resources

- Read `references/advisers.md` when you need the exact 15-adviser mapping, trigger scenes, or output prompts.
- Reuse `assets/problem-analysis-playground.html` when the user wants an interactive, visual, or workshop-style experience.
- For local preview or screenshots of the playground, use `npm run preview` and `npm run screenshot` from the repo root after installing the Playwright dependency.
- Read the `美以伊冲突` example in `references/advisers.md` when you need a concrete current-affairs-style test case for the framework.

## Operating rules

- Prefer the minimum number of advisers that resolves the case.
- When multiple advisers are used, each one must contribute a meaningfully different diagnosis; do not merely restate the same conclusion with different names.
- Separate diagnosis from recommendation.
- If the user asks a broad question, first clarify the noun, verb, and evaluation standard.
- If the user asks for strategy, always identify customer, moat, and execution bottleneck.
- If the user asks for action, end with one observable next step rather than a motivational summary.
- If the user asks for investment help, state that the framework is analytical and does not replace professional financial advice.
- If the user uses a live geopolitical or current-affairs topic (for example, the US-Israel-Iran conflict) as a test case, separate structural analysis from fact verification. Use the framework for diagnosis, and verify any latest facts separately before asserting them.
