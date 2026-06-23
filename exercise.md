## Week 3 — N8N + Claude Code Exercise

### Task path

- [ ] **Default** — Smart Daily Standup Bot (N8N ↔ Claude both directions)
- [ ] **A** — My own team tool: _name the tool and workflow_
- [ ] **B** — Memory-first workflow: _describe the memory approach_

### Setup

- **N8N URL:** (local `http://localhost:5678` or cloud URL)
- **Integration method used:**
  - [ ] `n8n-nodes-claude-code-cli` production Docker stack (`docker/production/n8n-with-claude-code`)
  - [ ] n8n.cloud + alternative LLM (specify): ___
- **Docker auth completed:** [ ] Yes — `claude login` succeeded in container

### Explore

- **First prompt to Claude Code about the workflow design:**
- **N8N nodes you researched before building:**
- **Required data sources connected** (check all that apply):
  - [ ] GitHub — commits since 24h
  - [ ] Redmine — issues assigned to me updated today
  - [ ] Slack — messages from channels/DMs today
- **Optional channels added** (check all that apply):
  - [ ] Gmail
  - [ ] Notion
  - [ ] Other: ___

### Vibe coding log

_Document the prompts you gave Claude Code to generate/refine the workflow, and what it produced._

| Prompt | What Claude generated | Did you use it as-is or edit it? |
|--------|-----------------------|----------------------------------|
|        |                       |                                  |
|        |                       |                                  |

### Build — Part 1 (N8N → Claude)

- **Workflow name in N8N:**
- **Nodes used** (list each node type):
- **Claude Code CLI node prompt** (paste the system prompt + user prompt):
- **Execution log result:** pass / fail
- **Screenshot:** _(attach N8N canvas screenshot)_

### Data sources — connection details

- **GitHub** — repo(s) fetched: `{owner}/{repo}`, credentials used: ___
- **Redmine** — base URL + API key configured: [ ] Yes / [ ] No
- **Slack** — channel(s) read: ___, Slack credential configured: [ ] Yes / [ ] No
- **Gmail** (optional) — filter used (label / date): ___
- **Other optional channel** (optional) — tool name + N8N node used: ___

### Build — Part 2 (Claude → N8N via MCP)

- **MCP tool name configured:** `run_standup_workflow`
- **Test prompt you used in Claude:**
- **Result:** Claude called the tool successfully? [ ] Yes / [ ] No
- **What Claude replied:**

### Memory verification

- **Session ID used:**
- **Second run result** — did Claude reference previous standup? [ ] Yes / [ ] No
- **What Claude said about yesterday:**

### Default path — acceptance criteria

_Check all that apply. Skip for Path A or B._

- [ ] 1. N8N running with Claude integration (screenshot attached)
- [ ] 2. Workflow executes with Claude Code CLI node (green execution log)
- [ ] 3. GitHub commits fetched and included in Claude's prompt
- [ ] 4. Redmine issues fetched and included in Claude's prompt
- [ ] 5. Slack messages fetched and included in Claude's prompt
- [ ] 6. (Bonus) Gmail or another optional channel also feeds data
- [ ] 7. MCP tool configured and callable from Claude
- [ ] 8. Standup summary generated from real data (not hardcoded)
- [ ] 9. Standup posted to your personal direct message or test channel
- [ ] 10. Memory persists across at least 2 runs
- [ ] 11. Both directions tested: N8N→Claude AND Claude→N8N

### Path A or B — my acceptance criteria

_Write 3–5 bullets for your own task. Skip if you chose Default._

1.
2.
3.

### Reflection

- **What surprised you about N8N + Claude integration:**
- **Which direction felt more natural** (N8N calling Claude, or Claude calling N8N):
- **What I would still verify manually** (at least two items):
- **One thing I want to explore in Week 4:**

### 60-second share (for live session)

_One sentence each: my workflow | one integration win | one thing I would still check by hand_