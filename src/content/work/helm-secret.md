---
idLabel: "WORK-004 · Unblock"
title: "Production Helm release-secret fix"
metric: "Helm secret > 1 MiB"
category: "Unblock"
context: "Production Helm releases failed when the Helm release secret exceeded Kubernetes' ~1 MiB secret-size limit — a hard unblock for shipping."
did: "Only CaaS has kubectl, so partnered with them to decrypt and inspect the secret. Found the pipeline copying a large certificate folder plus hundreds of JavaScript files in the chart; cleaned the cert folder, moved JS into the image with development, and recommended a single consolidated CA file instead of multiple cert references."
result: "Production Helm releases unblocked; secret size brought back under control."
tags: ["Helm", "OpenShift", "CaaS", "TLS"]
featured: false
order: 4
caseStudySlug: "helm-release-secret"
---
