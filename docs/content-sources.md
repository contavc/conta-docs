# Editorial sources

## Grow, 2026-12-29

The program was enabled on 29 December. The production settings match the tiers and time windows below. In `grow_flywheel_people`, a first payment in week two can satisfy both `sent_at` and `returned_at`. The Rust functions `level_two` and `level2_centipoints` use only direct referral points and have no minimum direct count for the recipient. Claims are separate from scoring and depend on availability in Grow.

Rules from [backend #1418](https://github.com/contavc/conta-backend/pull/1418) and [Grow #27](https://github.com/contavc/conta-grow/pull/27). Checked `sql/grow-flywheel.sql` (four steps, `sent_at` from any payment out, own money excluded, tiers 3/6/15/30/42, `point_brl_cents` 500, `level2_percent` 10, `review_days` 7, `window_days` 14, `return_after_days` 7) and `rust/crates/family-referrals/src/grow/flywheel.rs` (the highest tier reached sets the points for every person in the cycle). Payouts to the balance after a claim: `docs/grow-payouts.md` and `sql/grow-payouts.sql`. Goes live with `grow_flywheel_settings.enabled` and `starts_at`. The fee share shown in Grow is left out until its rate matches the referral program.

## PIX QR payments, 2026-12-28

[Conta #1421](https://github.com/contavc/conta/pull/1421) reached production at
`8b8cae1f5` after [backend #1318](https://github.com/contavc/conta-backend/pull/1318)
at `949265f9c`. Checked `lib/rails/{limits,qr-intent}.ts` against
`rust/crates/family-pix-intents/src/{intent,zod}.rs` for the inclusive
10 to 1,000,000 cent range. Verified the paid state and recovery in
`app/(app)/pay/qr/[code]/pay-qr-client.tsx`, `lib/nav/paid-qr-url.ts` and
`components/shared/paid-qr-entry.tsx`. This guidance covers external PIX QR
payments. It does not set limits on transfers between Conta accounts.

## Crypto quotes, 2026-12-28

[Conta #1424](https://github.com/contavc/conta/pull/1424) reached production at
`e5896faf3` after [backend #1321](https://github.com/contavc/conta-backend/pull/1321).
Checked `send-usdc-sol-client.tsx`, `send-usdt-eth-client.tsx` and
`lib/evm/crosschain/relay-preview.ts`. Only a rate-limited preview schedules
a new price request. The final quote and transfer remain separate.

## Account verification, 2026-12-28

[Conta #1507](https://github.com/contavc/conta/pull/1507) reached production at
`c8680d130`. Verified the rollout in `lib/backend/rust-canary.ts`, the countdown
in `components/phone/phone-verification.tsx`, the email refusal in
`lib/privy/sign-in-failure.ts`, the selfie states in
`app/(app)/account/verification/{screens-flow.tsx,use-verification.ts}` and
the button labels in `lib/i18n/messages/{pt,en}.ts`.

## Recovery messages, 2026-12-28

[Conta #1506](https://github.com/contavc/conta/pull/1506) reached production at
`df085ef95`. Checked `app/r/[token]/claim-link-client.tsx` and the global error
labels, `app/(app)/send/send-pix-client.tsx` and `lib/recipients.ts`. The quote
lifetime is 180,000 ms from issuance in backend `src/payouts/quote.ts` and
`rust/crates/family-payouts-status-read/src/snapshot.rs`. Checked Google
recovery in `components/onboarding/auth-methods.tsx`, security settings in
`lib/query/security-settings.ts`, the rollout in `lib/privy/passkey-security.ts`
and both languages in `lib/i18n/messages/{pt,en}.ts`.

## Pending PIX payments, 2026-12-27

[Conta PR #1471](https://github.com/contavc/conta/pull/1471) shipped in production
by commit `5aeb56d44`. Verified both payment screens in `pay-qr-client.tsx` and
`send-pix-client.tsx`, the slow state in `lib/processing/use-loader-phase.ts`,
the action in `components/processing/tx-loader.tsx`, and both labels in
`lib/i18n/messages/{pt,en}.ts`. The five-minute limit in
`lib/rails/payment-status-poll.ts` applies to pending status checks.
Manual checks and focus still work. QR refunds have a separate window.

## Merged pull request pass: 2026-12-26

The titles of every pull request merged since 2026-09-28 were read in the app (622), the backend
(997), the contracts, Grow, partners, extension and landing repositories. The descriptions and
current code were read for the ones that change something customers see. This section supersedes
older notes below where they differ.

| Statement | Source |
| --- | --- |
| Add a passkey on another device, 5 minute link, 5 passkeys at most | app #606, `account.security.passkeys` |
| Link an email or Google account; an address another account owns is refused | app #1398, #1441, #1451 |
| Private key export, 10 second warning, passkey or identity check | app #1376, #1377 |
| Email and phone confirmation for everyone | app #1225, #1238; both gates are `everyone` in `lib/backend/rust-canary.ts` |
| Magic Swap networks | app `lib/chains/registry.ts`; #696, #1010, #1287, #1320 |
| Charge codes and links, payment links in the camera, expired quotes | app #1021, #1210, #1385 |
| Money links: R$ 1 to R$ 10,000, cancel until claimed | backend `docs/money-links.md`; app `history.link` |
| Digital dollar sends: USDC on Base and Solana, USDT on Ethereum | app `send-dollars-client.tsx` |
| Withdrawals after a final refusal; statement for blocked accounts | app #1390, #1393, #1248 |
| Dollar option on payment links | app #1399, `docs/features/crypto-payment-links.md` |
| Receipt PDF and PIX transaction ID | app #663, #1232 |
| Reserve movements in the history, and the breakdown | app #755, #1213; backend #1012 |
| Warning and 10 second hold before losing Match | app #1383 |
| Referral earnings credited automatically, per person view, accounts of any age | app #694, `account.referrals`; backend #176, #482 |
| Conta Business | app #1337, `business.pt.ts`; backend `docs/business-accounts.md`; landing `content/pt/empresas.ts` |

Conta Business is documented before it opens at the product owner's request (2026-12-26). The page
matches the landing page. Batch payments, card acceptance and payments delegated to a team are off
for launch and are not mentioned. Teams and approvals are not promised by the landing page, so they
are not mentioned either.

Not verified, so not stated: whether emails about added or removed passkeys (backend #1131) and
daily Match notifications (backend #1313) are switched on in production, and which stablecoins
back cBRL today, or in what proportion. The public `contavc/conta-exit` README says the contract
holds both BRLA and BRS, and the contracts repository records BRS as an accepted reserve, but
nobody read the reserve on-chain for these docs. State it only after reading the contract's
reserve for each token, and record the block number here.

## Live feature audit: 2026-12-26

Every page was compared with `contavc/conta` (3928f07) and `contavc/conta-backend` main. This
section supersedes older notes below where they differ.

| Statement | Source |
| --- | --- |
| Interest is 13.65% APY since 2026-10-09 (the docs said 6%) | backend `docs/savings-yield.md`; app `savings.pt.ts` |
| Match has no goals, tiers or cycle cap; rate is 0 to 1% | backend `docs/conta-match.md`; app `lib/savings/match.ts` |
| Match unlocks 1/30 per day at 18:00 Brasília | app #1391, backend #1288; #1313 records the contract live on Base |
| Round-ups go to the next R$ 10, all or nothing | app #1384 and `lib/savings/amounts.ts`; backend #1276 |
| Referral share is 25% of fees; the 25% extra is retired | app `docs/referral-bonus-retirement.md` (production activation) |
| Vaquinha: two people, 72 h requests, 30 day exit | app #1307 and `shared-reserva.pt.ts` |
| Receiving PIX needs KYC, with the older-account allowance | backend `docs/pix-in-kyc-rollout.md` |
| New Brazilian accounts need an approved account in their name | backend #1329, `docs/pix-onramp-nominal-gate.md`; open rollout in #1163 and app #1291 |
| PIX contacts | app #1336, backend `docs/saved-recipients.md` |
| Payer name on receipts | app #1333 |
| PDF statement | app `/account/statement`, linked from the history |
| Google and email sign-in | app #1314 |
| App lock and passkey for payments, off by default | app #1284, #1285; backend `docs/passkey-settings.md` |
| Magic Swap minimums | backend `docs/magic-minimum.md` |
| Night mode, sounds, in-app news | backend `sql/product-updates.sql` |

Left out on purpose: surprise coupons at PIX checkout (app #1258: people find out by paying); the browser extension, agents, events and BRS sends
(limited accounts); the partner checkout (enabled per partner).

## Explorer guide — 2026-11-04

The support-shareable `/docs/basescan-e-etherscan` guide is available in both
configured locales (Portuguese and English). Its short introduction covers
where to check a balance; optional accordions explain explorer fields without
making the reader follow the full guided sequence.

External primary references reviewed:

- [What is BaseScan?](https://info.etherscan.com/what-is-basescan/): Base records,
  public lookups, no custody or control of funds by the explorer.
- [What is Etherscan?](https://kb.etherscan.com/what-is-etherscan): Ethereum records
  and the explorer's role as an independent public-data index.
- [Viewing Transactions](https://info-optimistic.etherscan.io/txs/): status,
  token-transfer participants, native ETH value and network fee fields. These
  shared Etherscan-style fields explain why native Value can be zero for a token
  transfer and why top-level To may refer to a contract.
- [Pending transactions](https://info.etherscan.com/what-is-a-pending-transaction/)
  and [failed transactions](https://support.etherscan.com/support/solutions/articles/69000793836-what-are-the-reasons-for-failed-transactions-):
  inclusion and execution states; failed attempts can incur network fees.

Conta-specific statements follow the existing wallet, balance, Reserve and
receipt pages. cBRL represents the real-denominated balance; the personal
Reserve has its own associated address. Explorer success describes the linked
on-chain transaction, not every step of a Pix payment. The guide does not promise
receipt of a Pix payment, a refund, settlement time or that an explorer balance
equals all money available in the app. It does not prescribe an unverified UI
button or claim Conta supports every network listed as an explorer example.

Accordions and their titles are reduced to readable text in the search index,
so the optional explanations remain searchable without raw JSX.

## Existing product evidence

The public docs explain Conta's main concepts to prospective users and investors.
Repository names and implementation details belong here, not in the reader's journey.

Reviewed on 2026-09-27; release claims rechecked on 2026-09-28:

The 2026-09-28 merged-feature audit also checked the app's August and September
PRs against production rollouts. This is a release-evidence checkpoint, not a
claim that every merged internal or pilot change belongs in public docs.

- Public payment links and fixed charges: `contavc/conta` PRs #296, #377 and
  #378 establish anonymous PIX checkout, charge states and approved-KYC owner
  eligibility. `contavc/conta-backend` PR #137 and app PR #628 record that
  the owner routes were opened to everyone and their legacy proxies retired.
  App PR #423 also implements Base USDC checkout, but explicitly says it
  defaults off pending funded activation; public docs therefore describe the
  verified PIX route and tell readers to follow the available options.
- Shareable receipts: app PR #614 and backend PR #129 record the `/receipt/:id`
  public route and every-owner rollout. The older `/callback` URL was removed.
  Receipt data is visible to holders of the opaque link without login.
- Older public flows: app PRs #27 and #35 introduced external digital-dollar
  sends, #49 and #50 introduced digital-dollar receiving, and PR #325 opened
  passkey management to everyone. The public pages explain the concepts and
  link to the website for exact steps and currently supported assets/networks.
- Open signup: app PR #636 and backend PR #145 removed invitation admission
  and report production rollout. No invitation requirement is asserted in
  this guided concept site; the website owns signup instructions.
- Push notifications: app PRs #475 and #495 implement per-device opt-in,
  activity/status categories and payment details. The product owner confirmed
  on 2026-09-28 that push is live for everyone. Payment pushes may show the
  amount and sender name, so do not repeat the original #475's generic-body
  privacy description after #495. Delivery still depends on device/browser
  permission and a subscription; the transaction history remains authoritative.
  This public rollout does not imply that the separately disabled background
  PIX flow or private BRS pilot is available to everyone.
- Referral vault claims: app PRs #544 and #573, backend PR #89 and the
  activated contract describe direct cBRL vault claims and the conditional
  25% post-activation bonus after 30 days of retained supporting principal.
  The referral UI is distinct from the initially pilot-only Reserva UI;
  app PR #640 and backend PR #148 subsequently opened Reserva itself to all
  eligible accounts.
- Daily Reserve yield: backend PRs #142 and #148 document public activation;
  backend PR #159 confirms the first production cBRL credits on 2026-09-28
  and records remaining scheduler reconciliation. This supports the existing
  6% APY explanation without promising any particular user's payout.
- Not yet a public availability claim: app `docs/agent-key-budgets.md` says
  agent management retains a username/account-mode pilot despite its 2026-09-19
  production deployment. App PR #419 describes BRS on Solana as a private
  pilot. App PR #484 keeps event QR creation on an allowlist. App PR #423
  leaves Base USDC link checkout disabled by default. A merged implementation
  or production deploy alone does not remove these gates.

- `contavc/conta`: `lib/privy/config.ts` confirms passkey access and an embedded
  wallet. `lib/evm/cbrl.ts` describes the cBRL wrapping model. The app and its
  existing payment documentation inform the high-level PIX and crypto explanation.
- `contavc/conta-backend`: the README describes shared services and a gradual
  migration. Infrastructure changes are not a product benefit or a public docs topic.
- `contavc/conta-contracts`: the README, `src/ContaBRL.sol`,
  `src/facets/StablecoinAdminFacet.sol`, `src/libraries/LibStablecoin.sol` and
  `deployments/base.json` describe backing, redemption and administrative powers.
  Wallet self-custody does not remove token-level freeze, pause or seizure powers.
- `contavc/conta-magic-router`: the README establishes its role in conversion
  quotes. The public explanation makes no promise that every token can be converted.
- [Avenia's BRLA page](https://avenia.io/brla) describes the issuer's 1:1 backing
  model and reserve reporting. Attribute these statements to the issuer.
- [Nora's BRS page](https://www.nora.finance/) and
  [token documentation](https://www.nora.finance/docs/integrate/core-concepts/brs-token)
  describe BRS and its real-denominated reference value.

The product owner clarified that cBRL wraps BRL stablecoins such as BRLA and BRS;
cBRL must not be described as government-regulated. Do not transfer a reserve
asset's or partner's regulatory status to the wrapper.

BRLA and BRS are examples of backing assets in the product model, not a statement
that every deployment holds both simultaneously. The reviewed Base manifest lists
BRLA as its reserve. No live reserve ratio or deployment-wide audit was performed
for this editorial update. The 1:1 example explains the model, before fees; it is
not a current reserve attestation or an unconditional redemption guarantee.

Public token records do not prove off-chain financial reserves. Avoid claims of
unrestricted access, immunity from compromise or universal superiority to banks.

## Scope after removing website duplication

The main website already covers product purpose, comparisons with banks,
passkey usage, PIX, digital-dollar receiving and pricing. These topics now
link or redirect to conta.vc instead of being repeated in docs. The public
docs retain wallet/authorisation concepts, token and reserve explanations,
transfers and money links.

Sources reviewed for overlap:

- https://www.conta.vc/sobre
- https://www.conta.vc/como-funciona
- https://www.conta.vc/seguranca
- https://www.conta.vc/ajuda
- https://www.conta.vc/receber-dolares
- https://www.conta.vc/precos

Usage metrics remain undecided and are not published. Business model, revenue,
fundraising and roadmap content remain out of scope. The public wallet page now names the relevant token-level administrative
powers without exposing operational runbooks or implying unrestricted assets.

## Why cBRL

The product owner identified provider redundancy as the main reason for cBRL:
a consistent user-facing balance while Conta integrates alternative BRL
stablecoins/providers. Describe routing new operations through an available,
compatible alternative without promising uninterrupted service, automatic retries
of in-flight payments, instant access to an unavailable issuer's reserves, or a
live multi-reserve deployment. Availability and capacity remain necessary.

This explanation records the product rationale, not a new live failover test.

## Guided reading, vaults and Magic Swap

The reader's sequence is wallet/self-custody → balance/stablecoins → cBRL →
BRLA/BRS → personal vault/Reserve → saving → Magic Swap → transfers.
The verification chapter was removed at the product owner's request. Its former
URLs redirect to the relevant wallet or backing concept page.
The numbered sidebar and the page transitions follow the same sequence.

Additional repository sources reviewed on 2026-09-27:

- `contavc/conta-contracts`, `docs/savings-vault.md`: one personal cBRL vault
  per owner, separate address, deposits and owner-directed withdrawals. The
  current design is upgradeable; do not describe these rules as immutable.
- `contavc/conta`, `docs/savings-general-availability.md`, PR #640, and
  `contavc/conta-backend` PR #148: both changes merged and deployed on
  2026-09-27, with the frontend username list and Worker savings roster
  removed for eligible accounts. The product owner confirmed public
  availability on 2026-09-28. The PRs verified live configuration and health
  but had no authenticated end-to-end browser smoke test. Public access still
  depends on profile readiness, authentication, wallet and cBRL eligibility;
  no automatic saving rule is activated without consent.
- `contavc/conta`, `docs/savings-apy.md` and `lib/i18n/messages/savings.en.ts`:
  manual deposits, optional round-ups and percentage saving, Match eligibility,
  withdrawal effects on pending Match, and separately Conta-funded interest.
  The public docs describe the currently displayed 6% APY and the
  backend's daily accrual, R$0.01 payout threshold and separate Conta-funded
  credits; see `contavc/conta-backend/docs/savings-yield.md`. This is a
  program rate, not yield generated by vault custody or the reserve backing.
  Pending interest is not spendable principal.
- `contavc/conta`, `lib/evm/magic-swap.ts` and
  `app/(app)/home/home-magic-card-content.tsx`: eligible asset conversion,
  estimated net amounts, route availability and completion/partial-result states.
- `contavc/conta-magic-router`, `README.md`: quote and conversion-route role.
  Public copy uses the product name Magic Swap and omits service architecture.

Current `contavc/conta/lib/evm/cbrl.ts` and the Base deployment manifest
identify BRLA as the current cBRL reserve token. BRS is an example of a
compatible alternative, not evidence of a live BRS-backed cBRL reserve.
The contract owner has token-level administrative powers, distinct from
wallet signing authority (`contavc/conta-contracts/src/ContaBRL.sol`).

Current `contavc/conta/app/(app)/send/page.tsx` keeps PIX send rails
available without approved KYC, while `phase54-foreign-pix-kyc.sql` limits
unverified Brazilian PIX receipts to R$500 per deposit and R$1,000 per
rolling 24 hours (including pending QR reservations), and requires approval
for foreign-account receipts. The current public `conta.vc/ajuda` text claims PIX is unavailable in
both directions before verification; it must be reconciled with the shipped
app behavior rather than copied into these docs.

Magic Swap is a conversion experience, distinct from cBRL's backing wrapper.
Do not promise universal token support, best execution, a fixed quoted amount,
instant completion or automatic success. The public page links to the main
website for receiving instructions instead of duplicating that guide.
