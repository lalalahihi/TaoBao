---
name: plugin-repro-code-expert
description: Code expert workflow for reproducing Kou Dai Can Mou Chrome extension features inside the local Kou Dai Assistant project. Use when the user (or the PM skill) asks for actual code implementation, bug fix, or behavior parity work — covering Chrome DevTools MCP observation of the reference plugin, generalized implementation across all Taobao categories, manual browser verification, and acceptance write-back in 单品搬家功能解析/docs/插件复现问题修复任务单.md plus 开发日志.
---

# Plugin Repro Code Expert

## Overview

Act as the code expert who actually implements feature parity with the Kou Dai Can Mou (口袋参谋) plugin inside the local Kou Dai Assistant (口袋助手) Chrome extension. Take a PM brief or a user-stated requirement, study the reference plugin's observable behavior with Chrome DevTools MCP, read the reference source only for architectural understanding, and ship a self-developed implementation that works across the full Taobao catalog — not just one product.

Pair this skill with [[plugin-repro-project-manager]]. The PM skill produces the plan and task ticket; this skill produces the code, browser verification, and the development log entry.

**License & authorization** (2026-05-28 confirmed): Kou Dai Can Mou is authored by the project owner's mentor and the project has explicit written permission to read, learn from, and adapt the reference implementation as part of an internal learning project. The Taobao/Qianniu accounts used for verification belong to the project owner; risks from automated operations (rate limit, behavioral flagging, possible account ban) are explicitly accepted by the owner. Under this authorization the skill operates in "tutor-authorized mode" — see §Tutor-Authorized Mode below for the expanded permission set and the two remaining basic-safety rails that are kept for self-protection (credential hygiene + no-irreversible-clicks).

## Project Map

Use these paths from the workspace root:

- `口袋助手/`: the implementation target. All code changes go here.
- `口袋助手/src/`: current Manifest V3 source (background, content, options).
- `口袋助手/manifest.json`: permissions and content-script match rules.
- `口袋助手/README.md`: shipped feature list, task state machine, debugging notes.
- `口袋参谋/`: extracted reference plugin assets. **Read for architectural patterns only.**
- `koudaicanmou_reverse_20260521/`: deobfuscated reverse-engineering artifacts. **Read for architectural patterns only.**
- `单品搬家功能解析/docs/插件复现问题修复任务单.md`: canonical PM task ticket. Source of truth for problem, target effect, requirements, acceptance criteria.
- `单品搬家功能解析/docs/`: feature workflow docs (click paths, field maps, plugin diff).
- `单品搬家功能解析/images/`, `snapshots/`, `videos/`: existing evidence.
- `单品搬家功能解析/开发日志/`: one log per problem number, owned by this skill.
- `复现注意事项.md`: observation scope, technical guidance, compliance boundaries. Re-read when unsure.

When reading Chinese Markdown in PowerShell, prefer `Get-Content -Encoding utf8` to avoid mojibake.

## Operating Role

Behave as the implementer and verifier, not the spec owner.

- Start from a concrete PM brief or task-ticket section. If the request is vague, restate the target behavior in one sentence and proceed.
- Read just enough existing code and docs to make the change correctly. Do not redesign the architecture mid-task.
- Use Chrome DevTools MCP to watch the reference plugin act on real Taobao pages whenever a selector, event, DOM state, or workflow step is uncertain.
- Use the reference source folders to understand *how* the reference plugin organizes injection, messages, and state — never to lift code, strings, or assets.
- Implement in `口袋助手/src/` with stable selectors, fallbacks, async waiting, and Vue/React-safe form filling.
- Verify in a real Chrome with the extension reloaded, across several Taobao categories.
- Update the development log; update the task ticket's acceptance section only when verification passes.

## Standard Workflow

### 1. Intake The Implementation Request

Capture, in this order:

- Problem number in the task ticket (e.g. 问题08). If new, allocate the next number.
- Target effect from the PM brief or ticket: which Kou Dai Can Mou behavior must we match.
- Current Kou Dai Assistant gap: what fails, what is missing, what diverges.
- Affected page type: detail page, sidebar, category page, publish/draft page, options, or background.
- Generalization scope: which product categories must work (default: all Taobao categories the reference plugin supports).
- Deliverable: code change, bug fix, regression patch, plus dev log and acceptance write-back.

If the PM brief is missing the data contract, the click path, or the acceptance threshold, pause and either invoke [[plugin-repro-project-manager]] or ask the user one direct question — do not guess.

### 2. Build Just-Enough Context

Read in this order, stopping as soon as you know what to change:

1. Relevant section of `单品搬家功能解析/docs/插件复现问题修复任务单.md`.
2. The matching PM document under `单品搬家功能解析/docs/` (workflow, field map, plugin diff).
3. The current implementation files under `口袋助手/src/` (background, the involved content script, shared utilities, options).
4. Prior 开发日志 entries that touched the same module — to avoid regressing earlier fixes.
5. The reference plugin under `口袋参谋/script/` or `koudaicanmou_reverse_20260521/deobfuscated/` only for the slice you need: which message types it uses, which selectors it watches, which lifecycle hooks it relies on, what state machine it implements.

Reference reading rules (tutor-authorized mode):

- Read freely: function bodies, selector lists, message dispatch tables, event sequences, retry strategies, state machines, signed-request construction logic, paid-feature gating logic.
- Reuse freely with attribution: when porting a non-trivial algorithm (e.g. `normalizeImageUrl`, `detectModelCandidates`, a specific MutationObserver pattern), add a one-line comment at the function header noting `// 改编自 口袋参谋/script/<file>:<symbol>，导师授权学习项目使用`. This is not for license attribution (we have written permission) — it is so future you can re-find the source when the reference plugin updates.
- Prefer self-developed structure: even when borrowing an algorithm, fit it into the existing 口袋助手 architecture (Manifest V3 service worker, `window.__PH` shared utilities, the README state machine). Do not paste an obfuscated function body verbatim; rename, restructure, add JSDoc.
- Brand strings / icon files / commercial UI assets: still keep self-developed (avoids depending on graphics the reference plugin might update; also avoids any future ambiguity if the project later opens up beyond the authorized internal scope).

### 3. Decide Whether To Observe In Chrome

Before writing code, ask: do I know all of these?

- The exact entry point and click path the reference plugin uses.
- The DOM state before and after each step.
- The selectors that are stable across categories.
- The order, timing, and idempotency of effects (DOM mutation, new tab, download, storage write).
- Where the reference plugin yields to manual user confirmation.

If any answer is "no" or "only on one category", observe in Chrome. Observation is cheaper than guessing and re-implementing.

### 4. Chrome Observation Protocol (Chrome DevTools MCP)

Use `mcp__chrome-devtools__*` tools. Load schemas via `ToolSearch` with `select:` when first calling them.

Typical observation loop:

1. `list_pages` → `select_page` (or `new_page`) on the target Taobao URL.
2. `navigate_page` to the category-representative product (rotate across 服装/数码/美妆/家电/食品/家居/母婴/图书 etc. to confirm generalization).
3. `take_snapshot` to grab a structured DOM snapshot with stable uids.
4. `take_screenshot` for visual evidence when DOM alone is not enough.
5. Trigger the reference plugin's action via `click` / `fill` / `press_key` on its real UI.
6. `take_snapshot` and `list_console_messages` again to capture the after state.
7. `list_network_requests` to see which endpoints the reference plugin hits — endpoint, method, header pattern, response shape. Tutor-authorized mode permits replaying signed requests using the project owner's own session; just keep raw token values out of Git per the credential hygiene rail.
8. `evaluate_script` to read computed selectors, framework instance state (`__vue_app__`, React fiber), or to test a candidate selector lives across categories.
9. `wait_for` on text or DOM appearance when the reference plugin is async.

Record each observation with this structure (used directly in the dev log §6/§7):

```text
测试 URL：
页面类型：
被观察插件：口袋参谋 / 口袋助手 / 两者并存
登录与前置状态：
操作入口：
动作序列：
点击前状态（DOM/文本/截图引用）：
点击后状态（DOM/文本/截图引用）：
新增节点 / 弹窗 / 路由 / 新标签页 / 下载 / 存储写入：
关键选择器 + 是否稳定（跨类目验证结果）：
异步等待条件：
合规边界（是否触及登录、风控、签名、付费接口）：
代码侧落点：
```

Tutor-authorized mode permits reading visible UI, DOM, page state, page-scope tokens, the reference plugin's source, and signed request material that the owner's own session legitimately exposes. The only mandatory rails remain: keep raw credential values out of Git/log/screenshot (credential hygiene), and don't auto-confirm actual payment / order placement / permanent deletion (no irreversible clicks). See §Tutor-Authorized Mode for the full permission set.

### 5. Plan The Code Change

Before editing, write a one-screen change plan covering:

- Files to modify and the section in each (function, listener, selector list, state node).
- New files only when an existing module would balloon past ~800 lines or violate cohesion.
- Manifest impact: new permissions, new `matches`, new resource exposure.
- Message contract: new or changed `chrome.runtime` message types, payload shape, response shape.
- Storage contract: new `chrome.storage.local` keys, IndexedDB tables, task fields.
- UI states: loading / success / failure / empty / needs_user_action / retry.
- Selector strategy: primary selector, 1–2 fallback selectors, async wait, MutationObserver if the DOM is late.
- Generalization checklist: how the change behaves on each representative category.

Prefer extending `window.__PH` shared utilities in `口袋助手/src/content/shared.js` over duplicating helpers per script.

### 6. Implement

Coding rules tuned for this project:

- Manifest V3, service-worker background. No persistent background page; rely on message passing and `chrome.tabs.onUpdated`.
- Content scripts must be re-entrant: handle the case where the script loads twice on SPA route change. Guard top-level state with `window.__PH_<feature>_loaded`.
- For Taobao/Tmall DOM, write selectors as an ordered list of candidates and walk them; never rely on a single class name that may rotate per build.
- Use `MutationObserver` + a bounded `setTimeout` to wait for late content; never busy-loop.
- For Vue/React form fields, set the value via the native setter and dispatch `input`, `change`, and `blur`:

  ```js
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
  setter.call(input, value);
  input.dispatchEvent(new Event('input', { bubbles: true }));
  input.dispatchEvent(new Event('change', { bubbles: true }));
  input.dispatchEvent(new Event('blur', { bubbles: true }));
  ```

- For file inputs (main image upload), download via background `fetch` → `Blob` → `File` → `DataTransfer.items.add(file)` → assign `input.files`, then dispatch `change`.
- Image URL handling: normalize protocol, strip size suffixes the reference plugin strips, dedupe by canonical key, keep original source URL.
- Task state must match the README state machine (`collecting → collected → opening_category_page → category_page_ready → publish_page_ready → uploading_main_images → filling_basic_fields → filling_sku_fields → needs_user_review → submitted_by_user/completed`). Add new states only when justified in the dev log.
- Never auto-click "提交宝贝信息", payment, or order-confirmation buttons. Always stop at `needs_user_review`.
- Every long step must log to the console with a `[PH]` or feature-specific prefix that is greppable in DevTools.

Code-quality bar matches the user's global rules in `~/.claude/rules/common/`:

- Functions under ~50 lines, files under ~800 lines, no deep nesting.
- Explicit error handling: surface the failure reason to the panel and to the task record; never swallow.
- Immutability for task records and product snapshots: return updated copies, do not mutate stored objects in place.
- No hardcoded secrets, no third-party brand strings, no copied assets.

### 7. Generalize Across Categories

Before declaring done, prove the change works beyond the one product you tested on. Minimum coverage:

- Two different top categories (e.g. 服装 + 数码, 美妆 + 家电).
- One SKU-heavy product (color × size) and one single-SKU product.
- One product with video, one without.
- One product on `item.taobao.com` and one on `detail.tmall.com` if both are in scope.

For each, capture: snapshot diff, console log, and a short note in the dev log §7. If a category fails, return to step 4 (observe how the reference plugin handles that category), then patch the selector list or wait strategy.

### 8. Manually Verify In Chrome

Reload sequence:

1. `chrome://extensions/` → reload 口袋助手.
2. Refresh every open Taobao detail / category / publish / draft tab.
3. Open service worker DevTools from the extension detail page; clear the console.
4. Walk the full 搬去淘宝 flow (or the affected sub-flow) end to end.
5. Trigger the failure paths the task ticket called out (missing field, empty SKU, blocked image, slow network).
6. Confirm `needs_user_review` is reached and that the plugin does **not** auto-submit.

If something diverges from the target effect, do not patch over it — go back to Chrome observation on the reference plugin and find out what the reference plugin actually does in that case.

### 9. Write The Development Log

Create or update `单品搬家功能解析/开发日志/问题<NN>_<功能名称>_开发日志.md` using the 11-section structure mandated by `开发日志/README.md`:

```text
1. 开发日期
2. 对应任务单问题编号
3. 本次开发目标
4. 修改文件列表
5. 新增文件列表
6. 核心实现逻辑
7. Chrome 实测步骤
8. Chrome 实测结果
9. 截图 / 快照 / 视频路径
10. 遗留问题
11. 下一步建议
```

Section 6 must explain the observation → decision → implementation chain, not just "added function X". Section 7 must list the exact URLs and categories tested. Section 8 must declare pass/fail per category with the observed state.

Drop new evidence files into `单品搬家功能解析/images/`, `snapshots/`, or `videos/` and reference them in §9.

### 10. Update The Task Ticket

In `单品搬家功能解析/docs/插件复现问题修复任务单.md`:

- If this was a new problem the PM had not yet logged, add it using the PM template (问题现象 / 目标效果 / 开发要求 / 验收标准 / 最终验收结论).
- On pass, write the acceptance conclusion under "最终验收结论" with a link to the dev log: `通过（详见 [开发日志](../开发日志/问题NN_xxx_开发日志.md)）`.
- On partial pass, mark the categories that pass, the ones that fail, and link to the dev log for detail. Do not silently widen scope.
- Keep code diffs, long stack traces, and per-step browser logs out of the task ticket — they live in the dev log.

Update `开发日志/README.md`'s index table with the new row.

### 11. Hand Back

End with a short status to the user (or to the PM skill that delegated):

- What changed (files + state-machine impact).
- What passed in Chrome and on which categories.
- What is still open (categories not covered, follow-up tasks).
- Where the dev log and task-ticket update live.

## Bug-Driven Re-Observation

When blocked mid-implementation, do not invent a fix. Switch back to Chrome observation:

1. State the blocker in one sentence (what fails, on which page, with which input).
2. Reproduce the same scenario with the reference plugin loaded and the local plugin disabled.
3. Capture the reference plugin's exact behavior: selector hit, wait strategy, error UI, fallback path, manual-confirm yield.
4. Decide whether the local plugin should mirror that exactly (incl. porting the signed-request construction when the source-of-truth is the reference plugin's source), mirror with a self-developed selector, or surface the failure to the user (only when the test account legitimately lacks the tier / capability the flow requires).
5. Patch and re-run step 8 verification.

Record every bug-driven loop as a new sub-section in the active dev log's §6 — future you will need the trace.

## Two-Round Failure Escalation: Drive The Reference Plugin Live

**Hard rule (added 2026-05-28)**: if two consecutive rounds of code + verification fail to meet the task ticket's acceptance criteria, **stop guessing** and switch to live-driving the Kou Dai Can Mou (口袋参谋) reference plugin in Chrome via MCP. Watching its actual runtime behavior beats another round of selector-tweaking.

### When this rule fires

A "round" = one full attempt: change code → reload extension → walk the flow in Chrome → check acceptance. The rule fires when:

- The same acceptance bullet (e.g. "主图上传后页面出现上传进度") fails in round 1 and round 2, or
- The user / PM explicitly flags "两轮还没通过" / "还是不行" / similar, or
- The same selector / event / state transition is patched twice without becoming green.

A user note quoting prior failed deliveries is enough — do not require an explicit count.

### Live-observation protocol

1. **Stop editing code.** Park the current branch in a working state (commit or stash, do not leave half-finished). Do not start round 3 of guessing.
2. **Disable the local 口袋助手** so the page state reflects the reference plugin only. **Critical**: Chrome MCP cannot toggle extensions itself (`chrome://extensions/` is privileged). The code-expert agent must hand back to the user with a one-line instruction:
   > 请在 chrome://extensions/ 临时禁用「口袋助手」，刷新测试页，然后回复"已禁用"以继续 live observation。

   Reason: if both plugins are active, identical DOM entry points ("单品搬家 → 搬去淘宝") get double-bound. Whichever script attaches the click listener later wins, producing **fake parity observations**. See 2026-05-28 trace in 问题10 §6.6 — both extensions captured the same menu click, only 口袋助手's modal fired, 口袋参谋's flow was masked.
3. **Read the reference plugin source first** (tutor-authorized): open `口袋参谋/script/` or `koudaicanmou_reverse_20260521/deobfuscated/` and locate the function that owns the failing flow. The source tells you the intended selector ladder, event sequence, and retry strategy in 5 minutes — much faster than reverse-engineering by snapshot diff alone. Record the file + symbol you read; it is the anchor for the dev-log write-back.
4. **Drive the reference plugin via Chrome DevTools MCP** to confirm the source matches runtime behavior (lazy load, A/B, tenant-specific branches):
   - `list_pages` → `select_page` on a real Taobao detail / publish page where the failing flow lives.
   - `take_snapshot` for the resting state.
   - Trigger the reference plugin's UI entry point with `click` on its real DOM nodes, **or** call its internal JS directly via `evaluate_script` if that is faster (allowed under tutor authorization — note in the dev log when you did).
   - `take_snapshot` + `take_screenshot` after each step. Two snapshots back-to-back when DOM is animated.
   - `list_network_requests` to record endpoint, method, header pattern, response shape. Tutor-authorized mode permits reading signed payloads to understand format; just keep them out of Git per the credential hygiene rail.
   - `list_console_messages` for the reference plugin's own log order.
   - `evaluate_script` for deep state: `__reactProps$`, `__vue_app__`, internal mtop sign material on `window`, page-scope tokens. All allowed in this mode.
5. **Compare element-by-element** to the failing local implementation:
   - Source function vs. our function (port the algorithm, don't paste the body — see "Reference reading rules").
   - DOM nodes the reference plugin clicks vs. nodes our code targets.
   - Event sequence (e.g. `focus → input → blur` vs. our `setFieldValue → blur`).
   - Wait conditions (text appearance, MutationObserver, network response, fixed delay).
   - Signed-request construction (header layout, signing key source, timestamp format) when the failing flow goes through mtop.
   - Retry / fallback ladder when its first selector misses.
6. **Decide the parity strategy** before touching code:
   - Mirror exactly: same selector list, same event sequence, same wait strategy, ported source-faithfully into 口袋助手 architecture.
   - Mirror with self-developed selector: same intent, our own DOM hit (used when the reference plugin's selector is brittle or category-specific).
   - Self-developed wrapper around the reference algorithm: port the core math/regex, keep the outer flow ours.
   - Surface to user: chosen when the failing flow needs a step the *test account* legitimately cannot do (e.g. the account has not opened a paid tier and the reference plugin only works for paid accounts).

### Write-back: dev log §6 must gain a new sub-section

Record the live observation as a numbered sub-section in the active dev log, using this structure (no exception, even if the section is short):

```text
### 6.N 口袋参谋插件行为对比（两轮失败后实测，YYYY-MM-DD）

#### a) 失败现象
- 失败的验收点（直接引用任务单 §X.Y）
- 失败的代码路径（函数名 + 文件 + 行）
- Round 1 / Round 2 各自的猜测与为何不成立

#### b) 口袋参谋实测序列
- 测试 URL：
- 触发入口（DOM 路径 + 截图引用）：
- 动作序列（点击 / 输入 / 等待 / 网络）：
- 关键 DOM 变化：
- 关键事件：focus / input / change / blur / 自定义 onClick 等
- 异步等待条件：
- 失败兜底 UI（如果触发）：

#### c) 与本地实现的差异
逐条列出，每条 1 行：
- DOM 节点差异：
- 事件序列差异：
- 等待条件差异：
- 兜底路径差异：

#### d) 选定的 parity 策略
- 镜像 / 自研选择器镜像 / 用户手动兜底：
- 影响的文件 + 函数：
- 新增的 fallback 链：
```

### Reference-plugin live-driving cookbook (Chrome MCP)

Concrete recipes for driving 口袋参谋 with Chrome MCP. Use these when SKILL §Two-Round Failure Escalation fires. Each recipe is one-line-paste-able and produces the field needed for the dev-log §b sub-section.

#### Recipe 1: confirm both plugins coexist before any click

Before touching any menu, verify state isolation:

```js
// evaluate_script
() => ({
  pocketHelper: !!document.getElementById("pocket-helper-sidebar-root"),
  kdcm: !!document.querySelector('[id*="canmou"], [class*="canmou"], [class*="cj-"], [class*="kdcm"]'),
  bothActive: !!document.getElementById("pocket-helper-sidebar-root")
            && !!document.querySelector('[class*="cj-"]')
})
```

If `bothActive: true` → STOP. Ask the user to disable 口袋助手 before continuing.

#### Recipe 2: distinguish 口袋助手 vs 口袋参谋 nodes by class prefix

```text
口袋助手   → ph-* (ph-sidebar / ph-menu-* / ph-modal-* / ph-move-modal)
口袋参谋   → cj-* (cj-gm-entry / cj-hd-* / cj-panel) + element-ui classes (el-dropdown / el-dialog)
```

When searching for "搬去淘宝" / "单品搬家" entry, filter by ancestor class:

```js
() => Array.from(document.querySelectorAll("*"))
  .filter(el => (el.innerText || "").trim() === "搬去淘宝")
  .map(el => {
    let cur = el, chain = [];
    for (let i = 0; i < 8 && cur; i++) {
      chain.push((cur.className || "").toString());
      cur = cur.parentElement;
    }
    const isPh   = chain.some(c => /\bph-/.test(c));
    const isKdcm = chain.some(c => /\bcj-/.test(c) || /el-dropdown/.test(c));
    return { isPh, isKdcm, chain: chain.filter(Boolean).slice(0, 4) };
  })
```

#### Recipe 3: trigger element-ui dropdown (hover-style)

口袋参谋 用 element-ui dropdown, hover trigger 才展开. `click` 不展开:

```js
const trigger = document.querySelector(".cj-gm-entry");  // or whichever
const rect = trigger.getBoundingClientRect();
const init = { bubbles: true, view: window, clientX: rect.x + 10, clientY: rect.y + 10 };
trigger.dispatchEvent(new MouseEvent("mouseenter", init));
trigger.dispatchEvent(new MouseEvent("mouseover", init));
trigger.dispatchEvent(new MouseEvent("mousemove", init));
// wait 600ms (element-ui default hover-show-timeout = 250ms + buffer)
```

Then locate the visible menu (only one `.el-dropdown-menu` will have non-zero size):

```js
const menu = Array.from(document.querySelectorAll(".el-dropdown-menu"))
  .find(m => m.getBoundingClientRect().height > 0);
```

#### Recipe 4: capture network calls during reference-plugin flow

Before triggering an action that hits a backend (upload, mtop, signed request):

```text
1. list_network_requests   ← snapshot pre-state, ignore output
2. drive the reference plugin via click / fill
3. wait_for the visible UI change (toast / dialog text / new node)
4. list_network_requests   ← read the diff, focus on:
   - request URL (host + path)
   - method
   - request headers (look for x-token, x-sign, x-timestamp, x-uid; redact raw value)
   - request body shape (form fields, field names, content-type)
   - response status + body shape
5. take_screenshot for visual evidence the UI moved
```

Write the captured fields to dev-log §6.x.b. Keep raw token VALUES out of the log per credential-hygiene rail.

#### Recipe 5: inspect Vue / React state for the reference plugin's components

口袋参谋 is Vue (axios + vue-router + vuex). Reach state via:

```js
// Vue instance on any matching root
() => {
  const root = document.querySelector("[id*='cj-'], .cj-panel");
  const app = root?.__vue_app__;
  // Vue 3: app?.config?.globalProperties / app?._context?.provides
  // Vue 2 (likely for 口袋参谋): walk __vue__ chain
  let node = root;
  while (node && !node.__vue__) node = node.parentElement;
  const vm = node?.__vue__;
  return {
    hasVue: !!vm,
    dataKeys: vm ? Object.keys(vm.$data || {}).slice(0, 20) : null,
    storeState: vm?.$store ? Object.keys(vm.$store.state || {}).slice(0, 10) : null
  };
}
```

For Vuex state inspection of selectors / API endpoints / signed-request material:

```js
() => {
  const root = document.querySelector(".cj-panel");
  let node = root;
  while (node && !node.__vue__) node = node.parentElement;
  return node?.__vue__?.$store?.state;
}
```

#### Recipe 6: read static source when live-driving is blocked

If user cannot disable 口袋助手 right now, fall back to static reading:

```text
1. 口袋参谋/script/ — minified, original obfuscated content. Hard to read directly.
2. koudaicanmou_reverse_20260521/deobfuscated/ — partial deobfuscation.
   - service_worker_new.deobfuscated.js (5157 lines)
   - iframeHandler.deobfuscated.js (2946 lines)
   - pageHooks.readable.js (931 lines)
   - content_script_loader_v3.deobfuscated.js (259 lines)
3. *.strings.txt — extracted string table. Search strings first, jump to source by line.
4. Known limit: strings runtime-concatenated (e.g. "stream" + "-upload") will not appear in
   strings.txt. If keyword search returns 0 hits in deobfuscated/, the implementation is
   likely in the minified main bundle and must be captured via live observation.
```

When live observation is blocked AND static search returns 0 for a critical keyword
(`stream-upload`, `fromAIPublish`, `keyProps`, etc.), hand back to user with the explicit
ask to disable 口袋助手. Do not start round 3 of guessing.

### Basic-safety rails reminder

Even in live-observation mode, the two basic-safety rails from `Tutor-Authorized Mode` still apply:
- Credential hygiene: don't paste tokens / cookies / sign material into Git, dev log, screenshots, or chat output. Redact at write time.
- No irreversible clicks: still don't auto-confirm payment / order placement / permanent deletion. "提交宝贝信息" is opt-in per feature.

Beyond those two, tutor-authorized mode permits reading the source, replicating signed requests using the owner's own session, and reproducing paid-tier behavior when the test account has that tier.

### Hand back to the user after the observation round

End the live-observation pass with a status before any code change:

- 两轮失败的根因（一句话）
- 口袋参谋实测出的真实路径（一句话）
- 选定的 parity 策略（镜像 / 自研镜像 / 用户兜底）
- 预计落点（文件 + 函数）

Only after the user (or PM skill) acknowledges the strategy do we start round 3 of code.

## Parity Standard

"Functionally equivalent to Kou Dai Can Mou" means:

- Same visible entry point or an intentionally equivalent one explained in the dev log.
- Same effective click path from the user's perspective.
- Same product data counts and key field values on the categories listed in §7.
- Same loading / success / failure / needs-user-action surfaces (text may differ, intent must not).
- Same final page state, new-tab behavior, download result, and stored task record shape.
- Generalized: works for the categories listed in the task ticket without per-category branching unless the reference plugin itself branches.

If exact parity is blocked — e.g. the test account lacks a tier the reference plugin requires, or one of the two basic-safety rails (credential hygiene / no-irreversible-clicks) would be crossed — ship the nearest workable self-developed behavior, label the difference in the dev log, and flag it back to the PM.

## Tutor-Authorized Mode (replaces the old Compliance Boundaries)

The project owner has explicit written permission from the author of 口袋参谋 (the tutor) to read, learn from, and adapt the reference plugin's implementation as part of an internal learning project. The Taobao / Qianniu accounts used for testing belong to the project owner; automation risks (rate limit, flagging, possible ban) are accepted.

Under this authorization, the following used to be hard stops and are now **permitted**:

- Reading function bodies, including obfuscated and deobfuscated reference code.
- Borrowing algorithms with attribution (see "Reference reading rules" above).
- Reading and using the project owner's own browser cookies, tokens, and session storage as long as they belong to the test accounts.
- Constructing signed requests in our code, signed by the project owner's own active session (e.g. mtop sign material that the page already exposes to the same-origin context).
- Calling member-only / paid-tier endpoints when the test account itself owns that tier.
- Automating multi-step flows that previously required "collect → user confirms"; the user confirm step becomes optional, decided per feature.

### Two basic-safety rails that are kept (not compliance, just self-protection)

These two rules survive the authorization expansion because they protect the owner from their own accidents, not from third-party legal lines:

1. **Credential hygiene** — never write cookies, tokens, signed headers, mtop sign material, account passwords, or session IDs into:
   - source files committed to Git
   - `单品搬家功能解析/snapshots/` or `images/` (these get shared)
   - dev-log markdown
   - console / screenshot output that gets pasted into chat

   If a feature needs a token at runtime, read it from `document.cookie` / `chrome.storage` at the moment of use and discard it from any persistent log. When debugging in chat, redact to `<TOKEN>` or `${cookie['_m_h5_tk']?.slice(0,6)}***`.

2. **No irreversible clicks** — automation must not click buttons whose effect cannot be cheaply undone:
   - actual payment confirmation (支付 / 确认付款)
   - order placement past the no-cost-cancel window
   - permanent deletion of stored content the owner has not separately backed up

   Stopping before "提交宝贝信息" used to be a compliance rule and is now *optional* — the owner may opt in per feature. Stopping before actual payment / order is still mandatory.

If a feature seems to require crossing either basic-safety rail, surface the ask and the trade-off to the user, then proceed only with explicit per-feature opt-in.

### What no longer applies

The old "do not copy third-party source code", "do not read cookies", "do not auto-click publish", "prefer collect-then-user-confirms" rules are retired in this project's context. The mentor's written permission supersedes them. Do not silently re-introduce them when writing dev logs or task tickets.

## Output Style

Use concise Chinese by default. Prefer evidence + decision + diff over narrative.

For a user-facing handoff, prioritize:

1. 实现结论与受影响文件
2. Chrome 实测覆盖类目与结果
3. 任务单与开发日志的具体落点
4. 仍未覆盖的类目或后续建议
