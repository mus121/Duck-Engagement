import { getMemberById } from '@/mocks/users';

export type ChatMessage = {
  id: string;
  sender: 'me' | 'them';
  sentAt: string;
} & (
  | { type: 'text'; text: string }
  | { type: 'image'; uri: string }
  | { type: 'voice'; durationSeconds: number }
);

export type Conversation = {
  id: string;
  memberId: string;
  unreadCount: number;
  messages: ChatMessage[];
};

export const conversations: Conversation[] = [
  {
    id: 'c1',
    memberId: 'u7',
    unreadCount: 2,
    messages: [
      { id: 'm1', sender: 'them', type: 'text', text: 'Hey! Loved your Rubicon at the trailhead today 🦆', sentAt: '2026-08-09T13:02:00Z' },
      { id: 'm2', sender: 'me', type: 'text', text: 'Ha, thanks! Was that your hand-painted duck on my hood?', sentAt: '2026-08-09T13:05:00Z' },
      { id: 'm3', sender: 'them', type: 'image', uri: 'https://picsum.photos/seed/chat-duck-1/800/800', sentAt: '2026-08-09T13:06:00Z' },
      { id: 'm4', sender: 'them', type: 'text', text: 'Guilty. I paint a new one every week.', sentAt: '2026-08-09T13:06:30Z' },
      { id: 'm5', sender: 'me', type: 'voice', durationSeconds: 12, sentAt: '2026-08-09T13:10:00Z' },
      { id: 'm6', sender: 'them', type: 'text', text: 'That is amazing, send me the recipe for that trail mix next 😄', sentAt: '2026-08-09T13:12:00Z' },
    ],
  },
  {
    id: 'c2',
    memberId: 'u2',
    unreadCount: 0,
    messages: [
      { id: 'm1', sender: 'them', type: 'text', text: 'You still up for the overlanding meetup Saturday?', sentAt: '2026-08-08T18:00:00Z' },
      { id: 'm2', sender: 'me', type: 'text', text: 'Wouldn’t miss it. Bringing the rooftop tent to show off.', sentAt: '2026-08-08T18:04:00Z' },
      { id: 'm3', sender: 'them', type: 'text', text: 'Perfect, see you at the trailhead at 8.', sentAt: '2026-08-08T18:05:00Z' },
    ],
  },
  {
    id: 'c3',
    memberId: 'u12',
    unreadCount: 1,
    messages: [
      { id: 'm1', sender: 'them', type: 'text', text: 'Got a spare winch line if you need one for Sunday.', sentAt: '2026-08-07T20:12:00Z' },
      { id: 'm2', sender: 'me', type: 'text', text: 'That would be a lifesaver, thank you!', sentAt: '2026-08-07T20:20:00Z' },
      { id: 'm3', sender: 'them', type: 'text', text: 'No problem, see you there 🦆', sentAt: '2026-08-09T08:00:00Z' },
    ],
  },
  {
    id: 'c4',
    memberId: 'u9',
    unreadCount: 0,
    messages: [
      { id: 'm1', sender: 'me', type: 'text', text: 'That sunset run photo you posted was incredible.', sentAt: '2026-08-05T21:00:00Z' },
      { id: 'm2', sender: 'them', type: 'image', uri: 'https://picsum.photos/seed/chat-sunset-1/800/800', sentAt: '2026-08-05T21:02:00Z' },
      { id: 'm3', sender: 'them', type: 'text', text: 'Thank you! The 392 sounds even better than it looks out there.', sentAt: '2026-08-05T21:03:00Z' },
    ],
  },
];

export function conversationsWithMember() {
  return conversations
    .map((conversation) => ({ conversation, member: getMemberById(conversation.memberId) }))
    .filter(
      (entry): entry is { conversation: Conversation; member: NonNullable<typeof entry.member> } =>
        Boolean(entry.member),
    )
    .sort((a, b) => {
      const aLast = a.conversation.messages.at(-1)?.sentAt ?? '';
      const bLast = b.conversation.messages.at(-1)?.sentAt ?? '';
      return bLast.localeCompare(aLast);
    });
}

export function getConversationById(id: string) {
  return conversations.find((conversation) => conversation.id === id);
}

export const totalUnreadCount = conversations.reduce((sum, c) => sum + c.unreadCount, 0);
