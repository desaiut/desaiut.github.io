---
idLabel: "WORK-003 · Toil"
title: "BAU health checks & automation"
metric: "7–10 hrs / week"
category: "Toil"
context: "Eight recurring BAU tasks — two daily health checks plus six demand-driven jobs that ran about 5–20 times depending on load — ate large blocks of every shift."
did: "Automated them with Azure DevOps YAML, Ansible, Bash, and PowerShell: two daily Bash/Ansible health-check jobs and six on-demand pipelines the team can trigger without hand-running the old steps."
result: "Health checks 30–45 min → under 2 min (~7–10 hours of toil removed each week); other six tasks 60+ min → under 2 min per run."
tags: ["Ansible", "Bash", "Azure DevOps", "PowerShell"]
featured: false
order: 3
---
