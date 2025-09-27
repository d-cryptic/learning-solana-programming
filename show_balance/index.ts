import { Connection, LAMPORTS_PER_SOL, PublicKey } from "@solana/web3.js";
import { airdrop } from "../airdrop";

export const showBalance = async (publicKey: PublicKey) => {
  const connection = new Connection(
    "http://localhost:8899", "confirmed"
  )

  const response = await connection.getAccountInfo(publicKey)

  return (response?.lamports ?? 0) / LAMPORTS_PER_SOL
}

// (async () => {
//   const publicKey = "HsXP2FexN89p1hLcx4ot7USypcJ4VZXaoA3TTLVK8Ngv"
//   const balance = await showBalance(new PublicKey(
//     publicKey
//   ))
//
//   console.log(`The balance for the key ${publicKey} is ${balance}`)
//   await airdrop(publicKey, 500)
//   const updatedbalance = await showBalance(new PublicKey(
//     publicKey
//   ))
//
//
//   console.log(`The updated balance for the key ${publicKey} is ${updatedbalance}`)
// })()
//

