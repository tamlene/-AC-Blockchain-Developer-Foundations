import crypto from "crypto";

export type Block = {
  index: number;
  timestamp: string;
  transactions: any[];
  previous_hash: string;
  current_hash: string;
};

function calculateBlockHash(block: Block): string {
  const rawData =
    block.index +
    block.timestamp +
    JSON.stringify(block.transactions) +
    block.previous_hash;

  return crypto.createHash("sha256").update(rawData).digest("hex");
}

// ✍️ TODO: Viết hàm tại đây
export function isValidBlock(block: Block): boolean {
  if (!block || !block.current_hash) {
    return false;
  }

  const expectedHash = calculateBlockHash(block);
  return block.current_hash === expectedHash;
}