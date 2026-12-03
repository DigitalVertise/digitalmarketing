# Project and task ownership

This repository uses mandatory attribution for all project and task work.

## Required project fields
- **Project owner:** named person or agent accountable for the project.
- **Created by:** the person or agent that created the project record.
- **Contributors:** every person or agent that has made a substantive contribution, with a short description and date.
- **Verified by:** person or agent who checked the outcome.
- **Status:** planned, in progress, blocked, or completed.
- **Evidence:** links to commits, pull requests, issues, build runs, deployments, or other verifiable outputs.

## Required task fields
Every task must identify:
- **Created by**
- **Assigned to** (one named person or agent accountable for delivery)
- **Worked by** (actual contributors; update as work happens)
- **Verified by**
- **Status**
- **Evidence / result**

## Operating rules
1. Do not start an assigned task until its assignee is explicitly named.
2. Record the actual worker, not only the assignee. If the assignee delegates, list each actual contributor and their contribution.
3. A project creator is recorded as its creator; creation does not automatically make them the ongoing owner.
4. Never infer or invent a person or agent identity. Use **Unknown — needs identification** when evidence is unavailable.
5. Record AI agents by their stable, recognizable agent name (and platform/repository identity where useful), not merely as “AI” or “assistant”.
6. Link work to immutable evidence wherever possible: commit SHA, PR, issue, workflow run, or deployment URL.
7. Mark work completed only after verification. The verifier and evidence must be recorded.
8. Preserve historical attribution. Do not overwrite prior contributors when ownership changes.

## GitHub implementation
- Use GitHub Issues for tasks and Pull Requests for proposed code changes.
- Apply the task issue form in .github/ISSUE_TEMPLATE/task.yml.
- Include attribution in PR descriptions and commit messages.
- Use the GitHub author/committer metadata as evidence, but also identify the responsible agent when an agent performed the work through a shared account.

## Existing work
Do not retroactively guess who created or performed historical work. Populate historical contributors only when commit, PR, issue, workflow, or other reliable records identify them. Otherwise mark the contributor as unknown pending confirmation.

## Initial attribution ledger

| Date | Work | Contributor | Evidence | Verification |
|---|---|---|---|---|
| 2026-12-03 | Added this ownership standard and the GitHub task issue form | ChatGPT (OpenAI assistant), using the authorized GitHub integration | Commits `c0d4aab820c300a91d35deb0d9d2343d209bbbde` and `21f661962a60fb13ffd6ebc7a703b18bc0fb6d78` | Both files fetched back successfully after commit |

Historical project creator and earlier contributors remain **Unknown — needs identification** until verified from repository history or other reliable records.
