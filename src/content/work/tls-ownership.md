---
idLabel: "WORK-007 · TLS"
title: "TLS certificate ownership on OpenShift / Istio"
metric: "Cert lifecycle owner"
category: "TLS"
context: "Microservice and gateway TLS was a recurring reliability risk — renewals, partner-issued certs, and hops outside the team's control."
did: "Became the go-to for team TLS: request new and renewal certificates, install leaf / root / intermediate certs on OpenShift and Istio (including partner-issued), engage owning teams when a renewal sits on a network hop, and drive continuous improvement to standardize certificate management across DI&A microservices."
result: "Clear ownership for issuance, renewal, and replacement — treated as part of reliability, not an afterthought, in regulated banking prod."
tags: ["TLS", "Istio", "OpenShift", "HashiCorp Vault"]
featured: false
order: 7
---
