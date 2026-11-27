---
title: "From mint to token account in SPL Token and Token-2022"
slug: "solana-security-series-4"
excerpt: "Read a mint, derive its associated token account and interpret the size returned by the token program. Extensions can change both storage and the amount a recipient can spend."
author: "jesjupyter (reviewed by ret2basic.eth)"
date: "2026-01-31"
updated: "2026-11-27"
readTime: "5 min read"
category: "Solana"
tags: ["Solana", "Security", "Anchor"]
featured: false
image: "/images/blog/Solana.jpg"
---

A wallet receives two transfers of 1,000 raw token units. For an ordinary SPL Token mint, the destination’s spendable amount rises by 1,000. For a Token-2022 mint configured to charge 1%, with a fee cap of at least 10 units, the destination’s spendable amount rises by **990** and its transfer-fee extension records **10** withheld. The mint supplies the fee policy. The destination account holds the balance and the withheld amount. [Solana transfer fees](https://solana.com/docs/tokens/extensions/transfer-fees)

Before preparing either transfer, read the mint account’s header owner to identify the token program. The associated token address depends on the wallet, that program ID and the mint. The token account itself also has a spending authority inside its data. These two owner fields answer different questions. The program ID selects the account parser, and the spending authority authorizes token operations. [Solana token accounts](https://solana.com/docs/tokens/basics/create-token-account)

## Find the mint, then find the holder

The mint address identifies the token. Its account header names the program that interprets it. For classic SPL Token that program is `TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA`. For Token-2022 it is `TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb`. The mint data records total supply, decimals and any mint or freeze authority. A holder's balance lives in a separate token account whose data records its mint, token authority and amount. Two holders of the same mint can therefore have different balances and spending authorities. [Solana token-account model](https://solana.com/docs/tokens)

| Question | Read this account and field |
| --- | --- |
| Which parser handles these bytes? | Program owner in the account header |
| Which token and how much can this holder spend? | Mint and amount in the token account, plus its state and applicable extension rules |
| Who can authorize an ordinary transfer? | The token account's authority or its approved delegate within the delegated amount |
| Can more tokens be issued? | The mint authority on the mint |

For a classic mint, the packed base layout is 82 bytes. A classic token account occupies 165. Its two public keys and amount take 72 bytes. The delegate takes 36, state takes one, the native-token reserve field takes 12, the delegated amount takes eight and the close authority takes 36. The fixed-width optional fields occupy their full space even when empty. These are lengths in the serialized token format. [Classic SPL Token state and packing](https://github.com/solana-program/token/blob/38de8d10be18f0d58d764aba768258c697a9984b/interface/src/state.rs)

## Follow an associated account from address to usable balance

A wallet may own several token accounts for the same mint. Its associated token account (ATA) is the conventional address clients can derive from the wallet, token program ID and mint, under the Associated Token Program. Deriving the address is possible before any account exists there. To receive a deposit into it, the account must also exist and be initialized for the intended mint and authority. [Creating a token account](https://solana.com/docs/tokens/basics/create-token-account)

1. The ATA program derives and checks the expected address, then asks the selected token program for the required account size through `GetAccountDataSize`.
2. It arranges rent funding, allocation and assignment to the selected token program. The account header now points at the program that can update the bytes.
3. It invokes `InitializeImmutableOwner`, then `InitializeAccount3` with the mint and wallet authority. On classic SPL Token the first instruction is accepted for compatibility and adds no immutable-owner restriction. On Token-2022 it installs the extension that prevents changing the token account’s owner authority. The second instruction initializes the token account itself. [Associated Token Program processor](https://github.com/solana-program/associated-token-account/blob/d20eb2fb7c0e1573fbf777423d94d8da9d5204d0/program/src/processor.rs)

If the mint already exists and a new holder opens an ATA, total mint supply stays the same. A later ordinary transfer changes the distribution of existing units between token accounts. Issuing additional units requires the mint's own minting instruction and authority.

## Read the length in the transaction log

The two recorded ATA creations asked different token programs the same sizing question. The program return data encodes the length as a little-endian integer.

| Token program in the trace | Return data (base64) | Decoded length |
| --- | --- | ---: |
| Classic SPL Token | `pQAAAAAAAAA=` | 165 bytes |
| Token-2022 for the observed mint | `swAAAAAAAAA=` | 179 bytes |

The classic program returns its fixed token-account size. Token-2022 combines the account extensions required by the mint with the extensions requested for this account. For an ATA with **only** `ImmutableOwner`, the layout takes **170 bytes**. That is 165 base bytes, one account-type byte and a four-byte type-and-length header for the zero-length extension. The observed **179** is a result for the mint in that transaction. Discover the actual extension types by decoding the account with its program's layout. [Classic transaction](https://solscan.io/tx/4kyRXRAMy6HHRnFqPDSo69UmUR9i6q8Hpbro9AHe9zciWn5UbRmyaGysDMuqELPVJpMg5UgkX3vpqyDxbzLvcMdZ) · [Token-2022 transaction](https://solscan.io/tx/DfNteAHtzxAhxZ4KyKNcu5BeQ6cqXUwhNMhUhxuAZdhbGL46Z5swP2YAtpco7Ruw7pkfs4otiwHbGXoKNpHxpKZ) · [Token-2022 sizing rules](https://github.com/solana-program/token-2022/blob/efe55b4c66486b053e68b266d2055c53a2e9a64b/interface/src/extension/mod.rs)

## Reconcile the two transfers

For the fee-bearing mint from the opening, a sender with 1,000 units sends all 1,000 to an empty destination. Assuming ordinary unfrozen accounts and no other transfers, the balances immediately afterward are shown below.

| Location | Classic mint | Token-2022 mint with the example fee |
| --- | ---: | ---: |
| Sender's spendable amount | 0 | 0 |
| Recipient's spendable amount | 1,000 | 990 |
| Fees withheld on the destination | 0 | 10 |

The fee remains with the destination as withheld value until an authorized collection moves it. Reducing the fee cap to **3** changes the same transfer to **997 spendable and 3 withheld**. An integration that credits deposits by the recipient's spendable balance can read before and after the transfer. The mint's extension explains the difference between the sender's debit and the recipient's credit. [Transfer-fee accounting](https://solana.com/docs/tokens/extensions/transfer-fees)
