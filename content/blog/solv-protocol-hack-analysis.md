---
title: "Solv’s BRO vault incident and the backing behind a receipt"
slug: "solv-protocol-hack-analysis"
excerpt: "Reconciling custody with receipts explains how a single deposit could be credited twice. Solv’s later incident review establishes which vault and participants were affected."
author: "ret2basic.eth"
date: "2026-03-07"
updated: "2026-11-27"
readTime: "3 min read"
category: "Hack Analysis"
tags: ["Solv Protocol", "Incorrect Accounting", "Hack Analysis", "ERC-3525"]
featured: false
image: "/images/blog/solv_protocol_hack_analysis.png"
---

A receipt tells its holder how much underlying value they can claim. If a vault receives 10 units once, how many new one-for-one receipts can it support? Ten. That answer should hold whether the deposit arrives as a whole NFT or as value carried by an NFT. In the March 2026 Bitcoin Reserve Offering (BRO) incident, a single economic deposit could be recognized twice. The discrepancy was between the assets in custody and the claims issued against them.

## What happened to the BRO vault

Solv dates the incident to March 5, 2026. Its subsequent review puts the loss at approximately **38.0474 SolvBTC**, worth about $2.7 million at the time. It identifies a single, non-public BRO vault and two affected participants. Solv says both had been fully compensated by March 9. Those figures describe this deployment. The technical explanation below concerns the accounting in its wrapper. [Solv’s March 29 incident review](https://governance.solv.finance/t/post-incident-review-bro-vault-incident-and-strengthened-security-commitments/51)

## What the wrapper holds

An ERC-3525 token has an ID, a slot and a value. Imagine two certificates in the same series. One ID carries 30 units and the other carries 70. There are two IDs and 100 units of value. Moving an entire certificate changes who owns its ID. Moving some value between eligible IDs in the same slot changes the amounts they carry. A wrapper that promises receipts per unit therefore needs to count value in the eligible slot. Counting received IDs gives a different answer. [ERC-3525 token and transfer semantics](https://eips.ethereum.org/EIPS/eip-3525)

A transfer can also notify a receiving contract. That notification lets the recipient check what it has received. The outer deposit request and the notification can both describe the same arrival. Neither observation, on its own, establishes that a second deposit took place.

## Reconcile one deposit across two ledgers

Suppose a simplified one-for-one wrapper starts with 100 eligible units in custody and 100 receipts outstanding. Ignore fees, yield and pending transfers. An ordinary deposit brings in another 10 units.

| After the deposit | Eligible value in custody | Receipts outstanding | Value per receipt if shared proportionally |
| --- | ---: | ---: | ---: |
| Credited once | 110 | 110 | 1 |
| Credited twice | 110 | 120 | 11/12 |

The second row already has a shortfall of 10. No price move or subsequent withdrawal is needed to see it. A wrapper promising a fixed unit owes 120 against 110. The fraction in the last column measures coverage of that promise. These are illustrative balances, separate from Solv’s reported loss.

In the reviewed wrapper, deposit processing and receipt notifications both participated in crediting the incoming value. Each local record could look internally consistent while the resulting receipt supply exceeded the backing. An event stream can explain *which* records changed. Custody and total receipt supply tell an operator whether those changes can all be honored.

## What a reviewer can verify

For a deposit-only interval, reconcile the change in receipt supply with the change in eligible value actually held, using the wrapper’s published conversion rule. Apply the same accounting assertion to ordinary whole-ID deposits and ordinary value deposits. Keep each slot separate. If the wrapper charges a fee or uses a changing exchange rate, show that term in the reconciliation as well.

A design review can assign one component responsibility for posting the final credit. Other participants in the transfer can validate the asset or report what arrived. In the 100-to-110 example, the decisive question at the end of the transaction is whether the owner of the original 100 receipts still has the same backing per receipt.
