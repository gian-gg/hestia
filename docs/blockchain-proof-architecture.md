# Hestia Blockchain Proof Architecture

## Purpose

Hestia should use blockchain as a **proof anchoring layer**, not as a payment rail.

The goal is straightforward:

- make important campaign records tamper-evident
- give donors and organizers a public verification trail
- keep donor identity, payment processor data, and raw evidence offchain

This approach matches Hestia's product promise of transparency and trust without turning the platform into a wallet-first crypto product.

## Chosen Scope

The first release should use:

- `Base Sepolia` for staging and development
- `Base mainnet` for production
- proof visibility in both public and app surfaces from v1

Blockchain is used to anchor proof for:

- campaign manifests
- donation receipt batches
- campaign updates
- completion reports

Blockchain is **not** used in v1 for:

- wallet-based donations
- token transfers
- smart contract custody
- onchain donor identity
- full onchain campaign execution

## Product Stance on Wallets

Hestia should not use wallet connection as the primary donor sign-in model.

The simplicity rule is:

- `Google` and `guest` remain the main donor entry paths
- wallet connection is capability-based, not identity-based
- account auth and wallet state are separate concerns

This means wallet connection should only appear when a user explicitly chooses a wallet-specific action. It should not replace the app's simple default donation path.

## Hybrid dApp Migration Path

Hestia can evolve into a hybrid dApp without forcing all users into wallet-first behavior.

### Phase 1: Proof-Anchored App

- real blockchain proof anchoring
- no donor wallet flow
- no wallet-required sign-in

### Phase 2: Hybrid Beta

- optional wallet donation support for eligible campaigns
- wallet connection introduced inside the `payment` step only
- fiat remains the primary donation rail
- wallet donation positioned as an advanced or beta option

### Phase 3: Broader Hybrid Rollout

- more campaigns support wallet donations
- organizers manage wallet-enabled campaign settings
- optional account-linked wallets may be added later
- donor wallet connection still remains optional

## System Architecture

The current transparency model is fixture-driven and pseudo-hashed. It should be replaced by a real, server-backed proof system.

### Core Components

1. **Proof Service**
   - builds canonical payloads
   - hashes payloads deterministically
   - stores offchain proof records
   - creates proof jobs for chain submission

2. **Proof Repository**
   - stores canonical payload metadata
   - stores proof job status
   - stores tx hash, block number, explorer URL, and anchor timestamps
   - replaces the current mock transparency repository

3. **Batching and Merkle Builder**
   - groups donation receipts by campaign and time window
   - computes a Merkle root for each batch
   - stores leaf hashes and inclusion proofs offchain

4. **Anchor Worker**
   - reads queued proof jobs
   - submits proof anchors to Base
   - confirms transaction status
   - retries failed jobs safely

5. **HestiaProofRegistry Contract**
   - minimal smart contract for immutable proof anchors
   - stores proof pointers and emits events
   - does not hold funds and does not manage payments

## Anchored Records

### 1. Campaign Manifest

Anchor a canonical record when a campaign is created and whenever an auditable published version changes.

Expected fields:

- campaign id
- organizer id
- title
- category
- location
- target amount
- published fund breakdown
- created date
- manifest version

### 2. Donation Receipt Batch

Do not anchor every donation directly as a separate transaction in v1. Batch receipts and anchor the Merkle root.

Each offchain receipt record should include:

- internal donation id
- campaign id
- amount
- donated date
- payment mode
- donor reference digest

Each anchored batch should include:

- batch id
- campaign id
- time window
- receipt count
- Merkle root

### 3. Campaign Update

Anchor campaign updates after they are published.

Expected fields:

- update id
- campaign id
- update text
- created date
- attached evidence digests
- update version

### 4. Completion Report

Anchor the completion summary when a campaign is formally closed.

Expected fields:

- campaign id
- closed date
- final total raised
- delivery summary
- evidence digests
- completion version

## Privacy and Security Rules

The following must never be written onchain:

- donor name
- donor email
- payment processor reference
- raw proof documents
- raw receipts
- raw images or videos
- internal moderation notes

Required privacy boundary:

- donor and payment references should be stored as HMAC-backed or salted digests
- raw evidence should remain in offchain storage
- only evidence digests or proof pointers should be anchored

Required security boundary:

- signing wallet must stay server-side
- private keys must come from environment secrets only
- client code must never construct or submit anchor transactions
- proof anchoring failure must never block the donation flow

## Onchain Contract Shape

`HestiaProofRegistry` should stay minimal.

Recommended anchor payload:

- `recordType`
- `entityKey`
- `rootHash`
- `metadataUri`
- `anchoredAt`

Recommended behavior:

- append-only anchors
- event emission for indexers and explorer visibility
- no payment logic
- no donor identity storage
- no mutable proof history

## Operational Flow

1. A campaign, donation receipt, update, or completion event is created in the app.
2. The server builds a canonical JSON payload for that event.
3. The payload is hashed deterministically.
4. The payload metadata is stored in the proof repository.
5. A proof job is queued.
6. Donation receipt jobs are grouped into a Merkle batch when eligible.
7. The worker submits the anchor transaction to Base.
8. After confirmation, the proof repository stores:
   - transaction hash
   - block number
   - explorer URL
   - anchor timestamp
   - final status
9. The UI renders the latest proof state.

Expected UI statuses:

- `queued`
- `submitting`
- `anchored`
- `failed`

## Product Surfaces

### `/campaigns/:id`

The public transparency section should become a real proof surface.

It should show:

- network
- anchor status
- last anchored time
- protected record count
- recent proof activity
- transaction or explorer links

The public copy should stay product-first and avoid crypto-heavy language.

### Donor Experience

Wallets should not appear in the main auth step.

The intended donor behavior is:

- no `Sign in with Wallet`
- wallet UI appears only after a donor selects a wallet payment rail
- fiat remains the default and visually primary path
- wallet donation is labeled as advanced or beta while the flow is being proven

This keeps the standard donor path simple while still allowing a future hybrid dApp rail.

### `/app/my-campaigns/:id`

The organizer transparency tab should become the operational audit view.

It should show:

- proof coverage
- queued anchors
- failed anchors
- manifest anchor status
- update anchor history
- completion report anchor status

### Organizer Experience

Organizer wallet complexity belongs in the app, not in the public donor entry flow.

Organizer-facing wallet capabilities should live in `/app/my-campaigns/:id` and future campaign creation flows.

Organizers should be able to configure:

- treasury or payout wallet
- network
- accepted tokens
- campaign funding mode

Campaigns should be able to remain:

- `fiat only`
- `hybrid`

Wallet configuration should never force all donors into wallet onboarding.

### `/app/my-donations/:id`

The donor detail page should expose receipt proof details.

It should show:

- receipt batch id
- receipt leaf hash
- inclusion proof availability
- transaction hash
- anchored time

This gives donors a verifiable proof path without exposing other donors' data.

## Planned Internal Types

These should live in `src/types` and remain the source of truth for the proof layer:

- `ProofRecordType`
- `ProofAnchorStatus`
- `CampaignManifestV1`
- `DonationReceiptV1`
- `DonationBatchV1`
- `CampaignUpdateManifestV1`
- `CompletionReportV1`
- `AnchoredProofRecord`

The current mock transparency model should be replaced by a real proof repository and proof service backed by these typed records.

## Data Model Direction

The donor auth model and the donation rail model should remain separate.

Directionally, the system should support concepts such as:

- `DonationAuthMode` constrained to `google` and `guest`
- `DonationPaymentRail`
- `WalletDonationStatus`
- `CampaignFundingMode`
- `LinkedWallet`

Recommended meaning:

- `DonationPaymentRail` separates fiat and wallet donation paths
- `CampaignFundingMode = "fiat" | "hybrid"`
- wallet-specific receipt and transaction state only exists when the wallet rail is active

Wallet-specific fields should not be pushed into the default donor model unless the chain rail is actually in use.

## Acceptance Notes

The implementation should be considered correct only if it satisfies all of the following:

- hashing is deterministic for the same canonical payload
- any meaningful record change produces a different hash
- donation receipt batching produces a valid Merkle root
- receipt inclusion proofs verify correctly against the anchored root
- no PII or raw payment references reach onchain payloads
- public and app surfaces render correct proof statuses
- donation submission remains functional when proof anchoring is delayed or fails
- standard donor flow remains usable with no wallet interaction
- wallet UI appears only after choosing a wallet payment rail
- campaigns without wallet support do not show wallet donation controls
- wallet or chain failures do not affect fiat donation flows
- organizer wallet configuration does not make wallet mandatory for donors

## Out of Scope for V1

The following are explicitly deferred:

- full onchain donations
- wallet donations at launch
- wallet connection as a required donor flow
- token incentives
- smart contract custody
- public donor wallets
- chain-based campaign payouts

Wallet-based donations may be added later as an explicit hybrid rail, but they are not part of the initial proof-anchoring release.

This design keeps blockchain focused on the part Hestia actually needs most: verifiable public proof for high-trust community giving, while preserving a simple default experience for mainstream donors.
