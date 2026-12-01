---
idLabel: "WORK-005 · Network"
title: "ADF JWT failures → missing NSG"
metric: "ADF noise stopped"
category: "Network"
context: "Intermittent Azure Data Factory failures on upstream CMTS JWT calls were creating production noise without an obvious app defect."
did: "Reviewed Integration Runtime logs for a week, traced failures to one OpenShift region VIP, confirmed a missing NSG rule with connectivity tests, and opened the NSG ticket. Separately prepared NSG requests for 10+ data flows among OpenShift, Data Factory, and Azure services, fixed Key Vault access policies with development, and remediated RBAC on Blob, Key Vault, Data Factory, and SQL."
result: "JWT/ADF failures stopped after the NSG rule; RBAC-related access incidents reduced to near zero."
tags: ["Azure Data Factory", "NSG", "OpenShift", "RBAC"]
featured: false
order: 5
---
