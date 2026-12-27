
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { useState } from "react";
import { PublicKey } from "@solana/web3.js";
const TOKEN_PROGRAM_ID = new PublicKey("TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA");


export default function TokenList() {
  const { connection } = useConnection();
  const { publicKey } = useWallet();
  const [tokens, setTokens] = useState([]);

  async function fetchTokens() {
    console.log("1. clicked", publicKey?.toBase58());
    if (!publicKey) return;

    console.log("2. asking Devnet...");
    const result = await connection.getParsedTokenAccountsByOwner(
      publicKey,
      { programId: TOKEN_PROGRAM_ID }
    );
    console.log("3. found", result.value.length, result.value);
    setTokens(result.value);
}
  return (
    <div>
      <button onClick={fetchTokens}>Load my tokens</button>
      <p>Found: {tokens.length}</p>
    
       {tokens.map((token) => {
        const info = token.account.data.parsed.info;
        return (
          <div
            key={token.pubkey.toBase58()}
            style={{ border: "1px solid gray", borderRadius: 8, padding: 12, marginTop: 10 }}
          >
            <p style={{ wordBreak: "break-all" }}>Mint: {info.mint}</p>
            <p>Amount: {info.tokenAmount.uiAmountString}</p>
          </div>
                );
      })}
    </div>
  );
}