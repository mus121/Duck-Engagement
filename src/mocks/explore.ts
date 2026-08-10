/**
 * Explore tab content model is an open product question (see README.md "Open Questions" #3:
 * further-away members vs. curated profiles vs. events/meetups). This mock data builds a "mix"
 * of all three so the UI shell can be evaluated end to end — swap for real data once confirmed.
 */

export type TrailEvent = {
  id: string;
  title: string;
  location: string;
  dateLabel: string;
  attendeeCount: number;
  cover: string;
};

export const trailEvents: TrailEvent[] = [
  {
    id: 'e1',
    title: 'Full Moon Overlanding Run',
    location: 'Hidden Falls Trail',
    dateLabel: 'Sat, Aug 15',
    attendeeCount: 34,
    cover: 'https://picsum.photos/seed/event-moon/900/600',
  },
  {
    id: 'e2',
    title: 'Rubicon Trail Cleanup',
    location: 'Rubicon Springs',
    dateLabel: 'Sun, Aug 23',
    attendeeCount: 61,
    cover: 'https://picsum.photos/seed/event-cleanup/900/600',
  },
  {
    id: 'e3',
    title: 'Duck-Painting Meetup',
    location: 'Base Camp Coffee Co.',
    dateLabel: 'Fri, Aug 28',
    attendeeCount: 18,
    cover: 'https://picsum.photos/seed/event-duck/900/600',
  },
];

export const exploreFilters = ['All', 'Members', 'Meetups', 'Featured'] as const;
export type ExploreFilter = (typeof exploreFilters)[number];
