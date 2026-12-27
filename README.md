# Solana Devnet Faucet

A small React app I built while learning Solana. You connect your wallet, ask for some free devnet SOL, check your balance and see which tokens you're holding.

Everything runs on **devnet**, so none of this is real money.
<img width="1836" height="974" alt="2026-12-27-061935_hyprshot" src="https://github.com/user-attachments/assets/437c8a62-d3ad-471c-82c2-0b23abdedb4d" />


## What it does

- Connects to your Solana wallet
- Requests a devnet airdrop
- Shows your SOL balance
- Lists your SPL tokens (mint address and amount)

## Built with

React, Vite, `@solana/web3.js` and the Solana wallet adapter.

## Running it

```bash
git clone 'https://github.com/Duckky-007/Devnet-Faucet'
npm install
npm run dev
```

Set your wallet to devnet before you try it.

If you want to use your own RPC, add a `.env` file:

```
VITE_RPC_URL='https://api.devnet.solana.com'
```

## Something that confused me

My token list showed `So111...112` with an amount of 0. It turns out that's Wrapped SOL. The token account stays around even when it's empty, until you close it. Your normal SOL balance is a separate thing.
