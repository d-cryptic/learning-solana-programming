import { Connection, Keypair, PublicKey, sendAndConfirmTransaction, Transaction, LAMPORTS_PER_SOL } from "@solana/web3.js"
import { airdrop } from "../airdrop"
import { Token, TOKEN_PROGRAM_ID } from "@solana/spl-token"

const createNewMint = async (mintWallet: Keypair): Promise<PublicKey> => {
  const connection = new Connection("http://localhost:8899", "confirmed");
  const creatorToken = await Token.createMint(
    connection,
    mintWallet,
    mintWallet.publicKey,
    null,
    8,
    TOKEN_PROGRAM_ID
  );
  return creatorToken.publicKey;
}

const transferTokens = async (
  tokenAddress: PublicKey,
  mintWallet: Keypair,
  receiver: PublicKey
): Promise<void> => {
  const connection = new Connection("http://localhost:8899", "confirmed");
  const creatorToken = new Token(connection, tokenAddress, TOKEN_PROGRAM_ID, mintWallet);

  const mintTokenAccount = await creatorToken.getOrCreateAssociatedAccountInfo(mintWallet.publicKey);

  const mintAmount = 100_000_000;
  await creatorToken.mintTo(mintTokenAccount.address, mintWallet.publicKey, [], mintAmount);

  const receiverTokenAccount = await creatorToken.getOrCreateAssociatedAccountInfo(receiver);

  console.log(`ReceiverTokenAccount address: ${receiverTokenAccount.address}`);

  const transferAmount = mintAmount / 2;
  const transaction = new Transaction().add(
    Token.createTransferInstruction(
      TOKEN_PROGRAM_ID,
      mintTokenAccount.address,
      receiverTokenAccount.address,
      mintWallet.publicKey,
      [],
      transferAmount
    )
  );

  const signature = await sendAndConfirmTransaction(
    connection,
    transaction,
    [mintWallet],
    { commitment: 'confirmed' }
  );
  console.log(`Transfer transaction signature: ${signature}`);
}

const main = async () => {
  try {
    console.log("Creating new mint wallet...");
    const mintWallet = Keypair.generate();

    console.log("Requesting airdrop...");
    await airdrop(mintWallet.publicKey, 2 * LAMPORTS_PER_SOL);

    console.log("Creating new token mint...");
    const creatorTokenAddress = await createNewMint(mintWallet);

    const receiverAddress = "5iLLay4GbTgKhFys6Lo3oZjWXd5Yzot6hYR7oZt8wbKw";

    try {
      const receiver = new PublicKey(receiverAddress);
      console.log("Minting and transferring tokens...");
      await transferTokens(creatorTokenAddress, mintWallet, receiver);
    } catch (error) {
      throw new Error(`Invalid receiver address: ${receiverAddress}`);
    }

    console.log(`\n✅ Success!`);
    console.log(`Creator token address: ${creatorTokenAddress}`);
    console.log(`Mint wallet address: ${mintWallet.publicKey}`);
  } catch (error) {
    console.error("\n❌ Error:", error);
    process.exit(1);
  }
};

main();
