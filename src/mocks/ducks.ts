import { getMemberById } from '@/mocks/users';

export type DuckReceipt = {
  id: string;
  fromUserId: string;
  sentAt: string;
  note?: string;
  seen: boolean;
};

export const duckReceipts: DuckReceipt[] = [
  { id: 'd1', fromUserId: 'u7', sentAt: '2026-08-09T14:20:00Z', note: 'Nice Rubicon!', seen: false },
  { id: 'd2', fromUserId: 'u2', sentAt: '2026-08-09T09:05:00Z', seen: false },
  { id: 'd3', fromUserId: 'u12', sentAt: '2026-08-08T19:40:00Z', note: 'Saw you on the trail today 🦆', seen: true },
  { id: 'd4', fromUserId: 'u4', sentAt: '2026-08-07T11:15:00Z', seen: true },
  { id: 'd5', fromUserId: 'u9', sentAt: '2026-08-05T17:30:00Z', note: 'Loved the sunset run', seen: true },
];

export function duckReceiptsWithMember() {
  return duckReceipts
    .map((receipt) => ({ receipt, member: getMemberById(receipt.fromUserId) }))
    .filter((entry): entry is { receipt: DuckReceipt; member: NonNullable<typeof entry.member> } =>
      Boolean(entry.member),
    );
}

export const unseenDuckCount = duckReceipts.filter((receipt) => !receipt.seen).length;
