# ScholarFlow Escrow

ScholarFlow Escrow is a Stellar scholarship disbursement MVP. It helps funders commit scholarship budgets on-chain and release tuition plus allowance tranches when enrollment, grades, and attendance milestones are verified.

## Core Idea

Scholarship money should not disappear inside administrative layers. This project models a program budget, student awards, milestone approvals, wallet splits, and appeal reserves. A funder deposits the program budget, schools attest milestones, and the Soroban contract releases the correct tranche to school and student wallets.

## Features

- Budget escrow model for government, NGO, or foundation programs
- 30 percent enrollment release, 35 percent first semester release, 35 percent second semester release
- Tuition and student allowance wallet split
- Appeal reserve for legitimate school data delays
- Public budget dashboard data model
- Soroban token transfer path using Stellar asset contracts
- ZK-ready eligibility proof design

## Project Structure

```text
app/
  api/scholarship/budget/route.ts Budget release planner endpoint
  api/payments/quote/route.ts     API quote route
  api/stellar/ledger/route.ts     Stellar testnet ledger status
  api/verify/route.ts             Local milestone proof verifier
budget-orchestrator/
  budget-engine.ts                Tranche and wallet split logic
components/
  MvpConsole.tsx                  Scholarship escrow dashboard
contracts/
  ScholarshipEscrow/              Soroban escrow contract
data/
  project.ts                      Demo awards and UI config
lib/
  stellar.ts, credential.ts, standards.ts, zk.ts
```

## Stellar Details

- Network: Stellar testnet
- RPC: `https://soroban-testnet.stellar.org`
- Contract module: `ScholarshipEscrow`
- Local contract alias: `CSCHOLAR-ESCROW-35`
- Asset rail: USDC SAC for scholarship disbursement, XLM for fees
- Required deployment variable: `NEXT_PUBLIC_STELLAR_CONTRACT_ID`

The contract uses Soroban token client calls for tranche transfers. Deploy the contract and configure the program asset address before a real payment test.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Create `.env.local`:

```bash
NEXT_PUBLIC_STELLAR_NETWORK=testnet
NEXT_PUBLIC_STELLAR_RPC_URL=https://soroban-testnet.stellar.org
NEXT_PUBLIC_STELLAR_CONTRACT_ID=your_deployed_contract_id
```

## Soroban Contract

```bash
cd contracts/ScholarshipEscrow
cargo test
```

Important functions:

- `create_program`
- `enroll_student`
- `release_tranche`
- `open_appeal`
- `register_zk_nullifier`

## Budget API Example

```bash
POST /api/scholarship/budget
```

Body:

```json
{
  "totalAward": 100000,
  "milestone": "enrollment",
  "schoolSharePercent": 60
}
```

## Track

Social impact, education financing, and public accountability.

## Team

RealliveNase
