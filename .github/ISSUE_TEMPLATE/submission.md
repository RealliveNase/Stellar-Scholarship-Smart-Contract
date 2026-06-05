---
name: StellarX Submission
about: Submit ScholarFlow Escrow for judging
title: "Team #__ - ScholarFlow Escrow"
labels: submission
assignees: ""
---

## Project Name
ScholarFlow Escrow

## One-Line Description
A Stellar scholarship escrow system that releases education funds directly to student and school wallets when verified milestones are met.

## Track
Track 5 Social Impact

## Problem It Solves
Scholarship money often moves through slow administrative layers, causing delays, leakage, and uncertainty for students who need funds for tuition, books, food, transport, and living costs. Students can lose focus or drop out while waiting for money that has already been approved. This project makes scholarship budgets transparent and releases funds automatically based on enrollment, grades, attendance, and appeal milestones.

## How It Uses Stellar
The MVP uses Stellar testnet and a Soroban contract named `ScholarshipEscrow`. The contract creates funded scholarship programs, enrolls students, tracks committed and released budgets, releases tranches to student and school wallets, and opens appeal reserves for legitimate delays. It uses Soroban token client calls for asset transfer logic and is designed for USDC SAC-based disbursement with XLM fees. The Next.js app includes a budget orchestrator that calculates 30/35/35 milestone releases, tuition/allowance wallet splits, and Stellar RPC status.

## GitHub Repository
https://github.com/RealliveNase/Stellar-Scholarship-Smart-Contract

## Network & Deployment
- Network: testnet
- Live app URL (if any): runs locally — see README
- Contract IDs / asset issuers (if any): Contract source included in `contracts/ScholarshipEscrow`; deploy to Stellar testnet and set `NEXT_PUBLIC_STELLAR_CONTRACT_ID`. Asset rail prepared for testnet USDC SAC and XLM fees.

## Team
- RealliveNase — @RealliveNase

## Novelty Note (optional, for bonus points)
The project treats scholarship delivery as a budget orchestration problem, not just a payment button. It models total program budget, committed awards, milestone releases, wallet splits, direct student allowance, school invoice payment, and appeal reserves so public money can be audited from source to beneficiary.

## Anything Else
Current limitation: milestone attestations are simulated with local records. Next step is school enrollment integration, attendance and grade attestation, deployed USDC testnet transfers, and a public fund utilization dashboard.
