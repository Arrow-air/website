# 创建 Bounty（Creating Bounties）

_本页面向发布 bounty 的核心贡献者与项目负责人。若你想**完成** bounty，见 [What are Bounties](https://www.arrowair.com/bounty/bounties/what-are-bounties) 与 [How to Claim](https://www.arrowair.com/bounty/bounties/how-to-claim)。_

Bounty 以 GitHub issue 的形式存在。本站的 bounty 看板由它们生成，因此没有单独的 CMS。

## 管线如何工作

1. **任何人用 [Bounty issue 表单](https://github.com/Arrow-air/website/issues/new?template=bounty.yml) 在 `Arrow-air/website` 仓库创建 issue。** 表单会打上 `bounty:proposed` 标签，看板会忽略它。
2. **有仓库权限的人通过添加 `bounty` 标签发布它。** 这是闸门：表单对任何人开放，但只有具备 triage 或 write 权限的贡献者才能把奖励放上公开看板。你的审阅队列是 [`label:bounty:proposed`](https://github.com/Arrow-air/website/issues?q=is%3Aissue+is%3Aopen+label%3Abounty%3Aproposed)。
3. **同步工作流**（仓库 Actions 标签中的 `Sync bounty board data`）读取每个带 `bounty` 标签的 issue，校验它，重新生成看板数据，并**开一个 pull request** 携带结果。
4. **合并该 PR**，看板会在下次站点部署时更新。

工作流开 PR 而不是直接提交，是因为看板分支需要审阅，也因为合并才是把奖励金额发布到公开页面的动作。第二双眼睛是目的本身，而非不便。

状态是派生的，不靠手动管理：

- **OPEN**：issue 开放、无 assignee
- **CLAIMED**：issue 开放、有 assignee。给认领者 assign 即是标记
- **EXPIRED**：issue 开放、已过 expiry 日期
- **Completed**（CLOSED）：issue 关闭

## 填写表单

表单本身在五个字段上阻止提交：Category、看板描述、Scope、Deliverables、Acceptance criteria。奖励也是必填，但表单无法强制「两字段至少其一」，所以两者皆无的 bounty 会在同步时被丢弃，并在日志中留警告。其他不适用项可跳过。

**Category**（必填）：九个[学科类别](https://www.arrowair.com/docs/community/disciplines)之一。决定 bounty 出现在看板哪一节。

**Project**：归属哪个 Arrow 项目。可选；不在看板显示，供 triage 用。

**Rewards**：仅数字金额，且 **USDC / ARROW 至少其一必填**。两者皆无的 bounty 会被看板丢弃并在 workflow 日志留警告，所以 bounty 不出现时先查那里。

**Expected completion window**：认领后工作大约需时的大致指引。可选。

**Expiry date**：可选。过此日期卡片显示 EXPIRED 并停止接受认领。

**Disciplines**：勾选贡献者需要的每个学科。它们在看板卡片上渲染为彩色标签，并与贡献者档案匹配，所以请诚实打标：1–3 个为典型。标签可跨类别：Engineering 下提交的 bounty 可带 Manufacturing 标签。

**Short bounty board description**（必填）：给公开卡片的 1–2 句。写给扫看板的人，不是写给做事的人。

**Thumbnail**：可选，但值得，因为带真实图片的卡片被认领更快。把图拖进任意评论框得到 URL，再贴到这里。

**Scope**（必填）：包含哪些工作。

**Deliverables**（必填）：贡献者交付什么。

**Acceptance criteria**（必填）：交付物必须跨过质量线。与 Deliverables 分开写，写成可检查的陈述。它化解「技术上交付了，但不够好」的争论；没有它，你的合同就没有质量条款。

**Reference material** 与 **Notes & links**：皆可选。先行作品、非目标、不要改的东西、相关 issue。

全程足够具体，让陌生人能在认领前判断自己能否做这份工作。

## 发布之后

- 添加 **`bounty`** 标签以发布。
- 运行 **Sync bounty board data** 工作流（Actions → Sync bounty board data → Run workflow），然后**合并它开的 PR**。
- 检查 workflow 日志中的 `::warning::` 行。畸形 bounty 会被静默丢弃而非让 run 失败，所以缺卡片通常意味着你没读到的警告。
- 若 run 显示 **"No bounty data changes"** 且不开 PR，这不等于「无事可做」。没有 `::warning::` 行且没有 PR 的绿色 run 意味着 job 读到了 _零_ issue，这指向 workflow 自身的 `permissions:` 块而非你的 bounty。在 hunt 格式错误前，先确认 run 能看到 issues。
- 在 Discord 宣布新 bounty，因为看板不通知任何人。
- 有人认领时：在 issue 线程确认并** assign 他们**。这才是把卡片翻成 CLAIMED 的动作，且只在下次同步后显示，所以及时运行以免两人开始同一工作。
- 工作被批准并支付后：关闭 issue。

## 编辑分类法

issue 表单中的类别与学科选项由规范分类法（`src/data/disciplines.json`）**生成**，所以不要手改 `bounty.yml` 的选项列表。分类法变更走社区审阅；落地后用 `node scripts/gen-bounty-form.mjs` 重新生成表单。