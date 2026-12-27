import React from 'react';
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import { WalletModalProvider, WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { Airdrop } from './airdrop';
import { CheckBalance } from './check_bal';
import TokenList from './TokenList';

import '@solana/wallet-adapter-react-ui/styles.css';
import './App.css';

const RPC_URL = import.meta.env.VITE_RPC_URL || 'https://api.devnet.solana.com';

function App() {
  return (
    <ConnectionProvider endpoint={RPC_URL}>
      <WalletProvider wallets={[]} autoConnect>
        <WalletModalProvider>
          <main className="page">
            <header className="top">
              <h1>Devnet faucet</h1>
              <WalletMultiButton />
            </header>

            <div className="row">
              <section className="panel balance">
                <h2>Your balance</h2>
                <CheckBalance />
              </section>
              <section className="panel">
                <h2>Free airdrop</h2>
                <Airdrop />
              </section>
            </div>

            <section className="panel tokens">
              <h2>Your tokens</h2>
              <TokenList />
            </section>
          </main>
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
}

export default App;