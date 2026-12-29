# Editorial sources

This repository is public. This file keeps the public references behind the docs and the limits of
what they may claim. Where a claim was checked in Conta's own code is recorded in a private
repository, never here (see `AGENTS.md`).

## Token issuers

- [Avenia's BRLA page](https://avenia.io/brla) describes the issuer's 1:1 backing model and reserve
  reporting. Attribute these statements to the issuer.
- [Nora's BRS page](https://www.nora.finance/) and
  [token documentation](https://www.nora.finance/docs/integrate/core-concepts/brs-token) describe
  BRS and its real-denominated reference value.

## What the docs may say about cBRL

- cBRL wraps real-denominated stablecoins. BRLA and BRS are examples in that model. Do not state
  which ones back it today, or in what proportion, without reading the contract's reserves on-chain.
- Do not describe cBRL as government-regulated, or transfer an issuer's or partner's regulatory
  status to it.
- The 1:1 example explains the model, before fees. It is not a reserve attestation or an
  unconditional redemption guarantee.
- Public token records do not prove off-chain financial reserves.
- The main reason for cBRL is to depend less on a single provider. Do not promise uninterrupted
  service, automatic retries of a payment in progress, or instant access to an unavailable issuer's
  reserves.
- Self-custody of the wallet does not remove the token's own administrative powers. Avoid claims of
  unrestricted access, immunity from compromise or universal superiority to banks.

## What the docs may say about products

- Reserve interest and Match are programs funded by Conta, not yield from vault custody or from the
  backing. Pending interest is not spendable.
- Magic Swap is a conversion, separate from cBRL's backing. Do not promise that every token is
  supported, a best price, a fixed quoted amount, instant completion or automatic success.
- Limits on external PIX QR payments do not apply to transfers between Conta accounts.
- A delayed quote and the transfer that follows it are separate steps.
- Payment notifications may show the amount and the sender's name. Delivery depends on the device's
  permission. The transaction history is what counts.

## Explorer guide

The `/docs/basescan-e-etherscan` guide exists in both languages so support can share it. Its short
introduction covers where to check a balance, and optional accordions explain the explorer fields.
References:

- [What is BaseScan?](https://info.etherscan.com/what-is-basescan/): Base records, public lookups,
  no custody or control of funds by the explorer.
- [What is Etherscan?](https://kb.etherscan.com/what-is-etherscan): Ethereum records and the
  explorer's role as an independent public-data index.
- [Viewing Transactions](https://info-optimistic.etherscan.io/txs/): status, token-transfer
  participants, native ETH value and network fee fields. They explain why native Value can be zero
  for a token transfer and why the top-level To may be a contract.
- [Pending transactions](https://info.etherscan.com/what-is-a-pending-transaction/) and
  [failed transactions](https://support.etherscan.com/support/solutions/articles/69000793836-what-are-the-reasons-for-failed-transactions-):
  inclusion and execution states. Failed attempts can incur network fees.

Explorer success describes the linked on-chain transaction, not every step of a PIX payment. The
guide does not promise receipt, a refund or a settlement time, or that an explorer balance equals all
the money available in the app. Listing a network as an example does not mean Conta supports it.

Accordions and their titles are reduced to readable text in the search index, so the optional
explanations stay searchable.

## Scope

The website covers product purpose, comparisons with banks, passkey use, PIX, receiving digital
dollars, signup and pricing. The docs link to it instead of repeating it:

- https://www.conta.vc/sobre
- https://www.conta.vc/como-funciona
- https://www.conta.vc/seguranca
- https://www.conta.vc/ajuda
- https://www.conta.vc/receber-dolares
- https://www.conta.vc/precos

Usage metrics, business model, revenue, fundraising and roadmap stay out. The reader's sequence is
wallet and self-custody → balance and stablecoins → cBRL → BRLA and BRS → personal vault and Reserve
→ saving → Magic Swap → transfers. The numbered sidebar and the page transitions follow it.
