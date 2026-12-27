import { useWallet ,useConnection } from "@solana/wallet-adapter-react"


export function Airdrop(){
    const wallet = useWallet();
    const { connection } = useConnection();

    async function sendAirdroptouser(){
        const amount = document.getElementById("Pubkeys").value
        await connection.requestAirdrop(wallet.publicKey, amount*1000000000)
        alert("Airdrop has Sent")

    }



    return <div>
        <input id="Pubkeys" type="number" placeholder="Amount"></input>
        <button onClick={sendAirdroptouser}>Send Airdrops</button>
    </div>

}