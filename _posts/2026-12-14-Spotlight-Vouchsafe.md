---
title: "Don't Trust Me, Bro. Trust the Math: Jay Kuri in 2600 (Autumn 2026)"
date: 2026-12-14
author: EULASploit
category: spotlight
---

Our very own **Jay Kuri** is featured in the **Autumn 2026** issue of *2600: The Hacker Quarterly* with an article titled **"Don't Trust Me, Bro. Trust the Math."** (pp. 49–50).

In the piece, Jay tackles the ongoing **re-centralization of the internet**—where identity, access, and trust increasingly funnel through centralized platforms, key servers, and single points of failure—and looks at how we can push back using cryptographic primitives instead of blind trust in third-party infrastructure.

### Fighting Re-Centralization with Vouchsafe

One of the practical tools highlighted in this space is **Vouchsafe** ([getvouchsafe.org](https://getvouchsafe.org/)), an open protocol created by Jay Kuri for self-verifying identity and trust. Rather than relying on central registries, key servers, or constant round-trip checks to ask an authority whether a token or identity is valid, Vouchsafe builds verification directly into the math:

* **Self-verifying identities & embedded keys:** Tokens carry their own cryptographic proof—binding a URN derived from a public key, the embedded public key itself, and a signature—so verification can happen locally without external lookups.
* **Composable trust & offline verification:** Attestations, vouches, and scoped delegations can travel with the token and be verified offline or across disconnected systems without central databases acting as choke points or breach targets.
* **IAM guarantees without centralized attack surfaces:** It aims to preserve the practical utility of identity and access management while stripping away single points of failure and centralized control.

### Read It, Discuss It, Build With It

Pick up a copy of the **Autumn 2026** issue of *2600* to read pages 49–50, explore the spec and libraries at [getvouchsafe.org](https://getvouchsafe.org/), and bring your questions, experiments, or hot takes on decentralized identity and auth to our next monthly meeting or Discord.

Congrats to Jay for getting into print!