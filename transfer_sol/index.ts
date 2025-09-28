import { Connection, Keypair, LAMPORTS_PER_SOL, PublicKey, sendAndConfirmTransaction, SystemProgram, Transaction } from "@solana/web3.js";
import { airdrop } from "../airdrop";
import { showBalance } from "../show_balance";

export const transferSol = async (from: Keypair, to: PublicKey, amount: number) => {
  const connection = new Connection("http://localhost:8899", "confirmed")
  const transaction = new Transaction();

  const instruction = SystemProgram.transfer({ fromPubkey: from.publicKey, toPubkey: to, lamports: LAMPORTS_PER_SOL * amount })

  transaction.add(instruction)
  await sendAndConfirmTransaction(connection, transaction, [from])
  console.log("done")
}

const secret = Uint8Array.from(
  [26, 37, 145, 143, 201, 227, 104, 250, 13, 181, 127, 46, 55, 153, 51, 196, 205, 249, 21, 139, 94, 222, 163, 99, 28, 52, 78, 53, 87, 107, 49, 128, 32, 205, 139, 204, 91, 216, 0, 87, 231, 237, 243, 74, 185, 65, 216, 240, 183, 22, 231, 101, 133, 89, 135, 17, 138, 127, 63, 117, 203, 138, 29, 114]
)

const fromKeyPair = Keypair.fromSecretKey(secret)
const toPublicKey = new PublicKey("HsXP2FexN89p1hLcx4ot7USypcJ4VZXaoA3TTLVK8Ngv");

// (async () => {
//   await airdrop(fromKeyPair.publicKey, 100)
//   const initBalance = await showBalance(fromKeyPair.publicKey)
//   console.log(`Initial balance of from wallet is ${initBalance}`)
//
//   const initBalanceTo = await showBalance(toPublicKey)
//   console.log(`Initial balance of from wallet is ${initBalanceTo}`)
//
//   await transferSol(fromKeyPair, toPublicKey, 50)
//
//   const updatedBalance = await showBalance(fromKeyPair.publicKey)
//   console.log(`Updated balance of from wallet is ${updatedBalance}`)
//
//   const updatedBalanceTo = await showBalance(toPublicKey)
//   console.log(`Updated balance of from wallet is ${updatedBalanceTo}`)
// })()
