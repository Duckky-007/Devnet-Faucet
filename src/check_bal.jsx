import { useWallet,useConnection } from "@solana/wallet-adapter-react";
import { LAMPORTS_PER_SOL } from "@solana/web3.js";
import { useState } from "react";

export function CheckBalance(){
    const wallet = useWallet();
    const { connection } = useConnection();
    const [bal, setBal] = useState(0);

    async function getBal(){

        const lamports = await connection.getBalance(wallet.publicKey);
        setBal(lamports/LAMPORTS_PER_SOL);
        return setBal;
    }

    return<div>
        <button onClick={getBal}>
        Refresh Balance
      </button>
      <p>{bal} SOL</p>
       
    </div>;



}