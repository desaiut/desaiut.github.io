---
idLabel: "WORK-002 · Delivery"
title: "Reusable Helm / image deploy pipeline"
metric: "10 min → <1 min"
category: "Delivery"
context: "Deploying Helm and image-based microservices across 5 UAT, 2 PTE, Pilot, and Production was slow and error-prone when done by hand — especially with environment-specific values."
did: "Designed Azure DevOps YAML / manifest-based pipelines that deploy one or many services in a single run by applying environment-specific values files. GitHub for microservice PRs; Azure Repos PRs on the pipelines; peer-review Production so non-production values and configs stay out."
result: "Typical deploy effort cut from about 10 minutes to under a minute across UAT, PTE, Pilot, and Production."
tags: ["Azure DevOps", "Helm", "OpenShift", "GitHub", "Azure Repos"]
featured: false
order: 2
---
