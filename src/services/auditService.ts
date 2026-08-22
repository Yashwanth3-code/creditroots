import { AuditLogItem, FinancialStatus } from '../types';
import { generateTransactionFingerprint } from '../utils/fingerprint';

const INITIAL_AUDIT_LOGS: AuditLogItem[] = [
  {
    id: 'AUD-9904',
    timestamp: '2026-08-15 09:30:00 UTC',
    event: 'TRANSACTION_REGISTERED',
    actor: 'Lender Gateway (Balaji Trade Credit)',
    targetId: 'TX-920912',
    status: 'VERIFIED',
    hashDigest: '110034a1789c0215e4e77a10029b021a0012a5c3b991d710034a1789c0215e4e'
  },
  {
    id: 'AUD-9903',
    timestamp: '2026-08-10 08:35:00 UTC',
    event: 'EVIDENCE_INGESTED',
    actor: 'Borrower (Meena Verma)',
    targetId: 'DOC-8805',
    status: 'VERIFIED',
    hashDigest: '33a90124a81b90c21a88b9012a44128f094128c91a0219b4e09124a81b90c21a'
  },
  {
    id: 'AUD-9902',
    timestamp: '2026-07-25 12:15:00 UTC',
    event: 'CONFLICT_FLAGGED',
    actor: 'Underwriting Engine (SYSTEM)',
    targetId: 'TX-920701',
    status: 'CONFLICT_DETECTED',
    hashDigest: 'ee9124a81b90c21a88b9012a44128f094128c91a0219b4e09124a81b90c21a88'
  },
  {
    id: 'AUD-9901',
    timestamp: '2026-06-01 10:45:00 UTC',
    event: 'TRANSACTION_CERTIFIED',
    actor: 'Desk Analyst (SYSTEM)',
    targetId: 'TX-920184',
    status: 'CERTIFIED',
    hashDigest: '4a218f094128c91a0219b4e09124a81b90c21a88b9012a44128f094128c91a02'
  }
];

export class AuditService {
  private events: AuditLogItem[];

  constructor(initialData: AuditLogItem[] = INITIAL_AUDIT_LOGS) {
    this.events = [...initialData];
  }

  public getAuditEvents(): AuditLogItem[] {
    return [...this.events];
  }

  public logEvent(params: {
    event: string;
    actor: string;
    targetId: string;
    status: FinancialStatus;
    hashDigest?: string;
  }): AuditLogItem {
    const id = `AUD-${10000 + this.events.length + 1}`;
    const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
    
    const hashDigest = params.hashDigest || generateTransactionFingerprint({
      id,
      borrowerId: params.targetId,
      lenderId: params.actor,
      amount: 0,
      type: params.event,
      transactionDate: timestamp,
      reference: params.status
    });

    const newEvent: AuditLogItem = {
      id,
      timestamp,
      event: params.event,
      actor: params.actor,
      targetId: params.targetId,
      status: params.status,
      hashDigest
    };

    // Prepend to event stream so latest events appear at the top
    this.events.unshift(newEvent);
    return newEvent;
  }

  public getMerkleRoot(): string {
    if (this.events.length === 0) return '0000000000000000000000000000000000000000000000000000000000000000';
    return this.events[0].hashDigest;
  }
}

export const auditService = new AuditService();
