import "dotenv/config";
import { createCNGNService } from "../cngn.js";

async function main() {
  const service = createCNGNService();

  const command = process.argv[2] ?? "list";

  if (command === "create") {
    const tokenOwner = process.argv[3] ?? process.env.OWNER;
    const spender = process.argv[4] ?? process.env.SPENDER;
    const amount = process.argv[5] ?? process.env.ALLOWANCE_AMOUNT ?? "500000";

    if (!tokenOwner || !spender) {
      console.log("Usage: npx tsx src/allowance.ts create <tokenOwner> <spender> <amount>");
      return;
    }

    console.log(`Creating allowance: ${tokenOwner} authorizes ${spender} for ${amount}...`);
    const result = await service.createAllowance({ tokenOwner, spender, amount });
    console.log("Allowance created!");
    console.dir(result, { depth: null });
  } else if (command === "transferFrom") {
    const contractId = process.argv[3] ?? process.env.CONTRACT_ID;
    const spender = process.argv[4] ?? process.env.SPENDER;
    const allowanceCid = process.argv[5] ?? process.env.ALLOWANCE_CID;
    const to = process.argv[6] ?? process.env.TRANSFER_TO;
    const amount = process.argv[7] ?? process.env.TRANSFER_AMOUNT ?? "500000";

    if (!contractId || !spender || !allowanceCid || !to) {
      console.log(
        "Usage: npx tsx src/allowance.ts transferFrom <tokenCid> <spender> <allowanceCid> <to> <amount>",
      );
      return;
    }

    console.log(`Transferring ${amount} cNGN from ${contractId} via allowance ${allowanceCid} to ${to}...`);
    const result = await service.transferFrom({
      contractId,
      spender,
      allowanceCid,
      to,
      amount,
    });
    console.log("TransferFrom successful!");
    console.dir(result, { depth: null });
  } else {
    console.log("Listing active allowances...");
    const allowances = await service.getAllowances();
    console.log(`Found ${allowances.length} active allowance(s):`);
    console.dir(allowances, { depth: null });
  }
}

main().catch(console.error);
