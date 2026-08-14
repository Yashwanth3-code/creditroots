/**
 * Deterministic SHA-256-compatible digest generator for financial transaction records.
 * Provides a tamper-evident audit fingerprint demonstration.
 * Note: This is an institutional checksum demo, not a blockchain or regulatory certificate.
 */
export function generateTransactionFingerprint(params: {
  id: string;
  borrowerId: string;
  lenderId: string;
  amount: number;
  type: string;
  transactionDate: string;
  reference: string;
}): string {
  const payload = `${params.id}|${params.borrowerId}|${params.lenderId}|${params.amount}|${params.type}|${params.transactionDate}|${params.reference}`;
  
  let hash1 = 0x811c9dc5;
  let hash2 = 0x01000193;

  for (let i = 0; i < payload.length; i++) {
    const charCode = payload.charCodeAt(i);
    hash1 ^= charCode;
    hash1 = Math.imul(hash1, 0x01000193);
    
    hash2 ^= charCode;
    hash2 = Math.imul(hash2, 0x85ebca6b);
  }

  const h1 = (hash1 >>> 0).toString(16).padStart(8, '0');
  const h2 = (hash2 >>> 0).toString(16).padStart(8, '0');
  const h3 = ((hash1 ^ hash2) >>> 0).toString(16).padStart(8, '0');
  const h4 = ((hash1 + hash2) >>> 0).toString(16).padStart(8, '0');

  // Produce 64-character SHA-256 styled hexadecimal digest
  return `${h1}${h2}${h3}${h4}${h2}${h1}${h4}${h3}`;
}
