export type JeepMember = {
  id: string;
  name: string;
  age: number;
  jeepModel: string;
  bio: string;
  tags: string[];
  distanceMiles: number;
  avatar: string;
  photos: string[];
  online: boolean;
  lastActiveLabel: string;
  ducksSent: number;
  /** Normalized 0-1 position used to place the pin on the stylized Home map. */
  mapPosition: { x: number; y: number };
};

function avatar(id: number) {
  return `https://i.pravatar.cc/300?img=${id}`;
}

function gallery(seed: string, count: number) {
  return Array.from({ length: count }, (_, i) => `https://picsum.photos/seed/${seed}-${i}/800/1000`);
}

export const jeepMembers: JeepMember[] = [
  {
    id: 'u1',
    name: 'Mara Coleridge',
    age: 29,
    jeepModel: "Wrangler Rubicon '21",
    bio: 'Weekend rock crawler, weekday nurse. Always got a spare duck in the glovebox.',
    tags: ['Rock Crawling', 'Winching', 'Camping'],
    distanceMiles: 0.6,
    avatar: avatar(47),
    photos: gallery('mara', 3),
    online: true,
    lastActiveLabel: 'Active now',
    ducksSent: 14,
    mapPosition: { x: 0.32, y: 0.28 },
  },
  {
    id: 'u2',
    name: 'Desmond Ruiz',
    age: 34,
    jeepModel: "Gladiator Mojave '22",
    bio: 'Overlanding builds and trail repair. Ask me about my roof-top tent setup.',
    tags: ['Overlanding', 'Trail Repair', 'Photography'],
    distanceMiles: 1.2,
    avatar: avatar(12),
    photos: gallery('desmond', 4),
    online: true,
    lastActiveLabel: 'Active now',
    ducksSent: 31,
    mapPosition: { x: 0.62, y: 0.4 },
  },
  {
    id: 'u3',
    name: 'Priya Nandan',
    age: 26,
    jeepModel: "Wrangler Sahara '19",
    bio: 'New to off-roading, here for the community more than the mud.',
    tags: ['Camping', 'Photography'],
    distanceMiles: 2.4,
    avatar: avatar(25),
    photos: gallery('priya', 3),
    online: false,
    lastActiveLabel: 'Active 2h ago',
    ducksSent: 5,
    mapPosition: { x: 0.2, y: 0.62 },
  },
  {
    id: 'u4',
    name: 'Jonas Whitfield',
    age: 41,
    jeepModel: "CJ-7 Renegade '82",
    bio: 'Restoring a classic CJ-7 one weekend at a time. 40 years of trail stories.',
    tags: ['Restoration', 'Rock Crawling'],
    distanceMiles: 3.1,
    avatar: avatar(33),
    photos: gallery('jonas', 4),
    online: false,
    lastActiveLabel: 'Active yesterday',
    ducksSent: 62,
    mapPosition: { x: 0.75, y: 0.68 },
  },
  {
    id: 'u5',
    name: 'Talia Brooks',
    age: 31,
    jeepModel: "Grand Cherokee Trailhawk '23",
    bio: 'Trail running club organizer. My Jeep has seen more mud than pavement.',
    tags: ['Trail Repair', 'Camping', 'Winching'],
    distanceMiles: 4.0,
    avatar: avatar(9),
    photos: gallery('talia', 3),
    online: true,
    lastActiveLabel: 'Active now',
    ducksSent: 9,
    mapPosition: { x: 0.45, y: 0.18 },
  },
  {
    id: 'u6',
    name: 'Owen Pratt',
    age: 38,
    jeepModel: "Wrangler 4xe '23",
    bio: 'Electric Wrangler convert. Still just as capable on the rocks.',
    tags: ['Overlanding', 'Photography'],
    distanceMiles: 5.6,
    avatar: avatar(15),
    photos: gallery('owen', 3),
    online: false,
    lastActiveLabel: 'Active 5h ago',
    ducksSent: 22,
    mapPosition: { x: 0.85, y: 0.22 },
  },
  {
    id: 'u7',
    name: 'Selene Marchetti',
    age: 27,
    jeepModel: "Wrangler Unlimited '20",
    bio: 'Duck artist — I hand-paint every duck before I leave it on a Jeep.',
    tags: ['Duck Art', 'Camping'],
    distanceMiles: 0.9,
    avatar: avatar(29),
    photos: gallery('selene', 4),
    online: true,
    lastActiveLabel: 'Active now',
    ducksSent: 88,
    mapPosition: { x: 0.55, y: 0.55 },
  },
  {
    id: 'u8',
    name: 'Marcus Yi',
    age: 45,
    jeepModel: "Comanche '88",
    bio: 'If it has a Jeep badge, I probably want to talk about it for an hour.',
    tags: ['Restoration', 'Trail Repair'],
    distanceMiles: 6.3,
    avatar: avatar(52),
    photos: gallery('marcus', 3),
    online: false,
    lastActiveLabel: 'Active 1d ago',
    ducksSent: 41,
    mapPosition: { x: 0.15, y: 0.42 },
  },
  {
    id: 'u9',
    name: 'Harriet Solano',
    age: 33,
    jeepModel: "Wrangler Rubicon 392 '22",
    bio: 'V8 Wrangler owner. Loud, proud, and always down for a sunset trail.',
    tags: ['Rock Crawling', 'Photography'],
    distanceMiles: 2.0,
    avatar: avatar(41),
    photos: gallery('harriet', 4),
    online: true,
    lastActiveLabel: 'Active now',
    ducksSent: 19,
    mapPosition: { x: 0.68, y: 0.12 },
  },
  {
    id: 'u10',
    name: 'Felix Ondra',
    age: 24,
    jeepModel: "Renegade Trailhawk '21",
    bio: 'Smallest Jeep in the group, biggest attitude on the trail.',
    tags: ['Camping', 'Overlanding'],
    distanceMiles: 3.7,
    avatar: avatar(60),
    photos: gallery('felix', 3),
    online: false,
    lastActiveLabel: 'Active 3h ago',
    ducksSent: 7,
    mapPosition: { x: 0.3, y: 0.78 },
  },
  {
    id: 'u11',
    name: 'Noor Abbasi',
    age: 30,
    jeepModel: "Wrangler Sport '18",
    bio: 'Doors off from April to October, no exceptions.',
    tags: ['Camping', 'Winching'],
    distanceMiles: 7.1,
    avatar: avatar(20),
    photos: gallery('noor', 3),
    online: false,
    lastActiveLabel: 'Active 2d ago',
    ducksSent: 12,
    mapPosition: { x: 0.9, y: 0.5 },
  },
  {
    id: 'u12',
    name: 'Bram Kessler',
    age: 36,
    jeepModel: "Gladiator Rubicon '20",
    bio: 'Winch first, ask questions later. Always carrying extra recovery gear.',
    tags: ['Winching', 'Trail Repair', 'Rock Crawling'],
    distanceMiles: 1.8,
    avatar: avatar(8),
    photos: gallery('bram', 4),
    online: true,
    lastActiveLabel: 'Active now',
    ducksSent: 27,
    mapPosition: { x: 0.4, y: 0.45 },
  },
];

export function getMemberById(id: string) {
  return jeepMembers.find((member) => member.id === id);
}

export const currentUser = {
  id: 'me',
  name: 'Sam Reyes',
  age: 30,
  jeepModel: "Wrangler Rubicon '20",
  bio: 'Chasing trailheads on weekends. Always carrying a spare duck.',
  tags: ['Rock Crawling', 'Camping', 'Overlanding'],
  avatar: avatar(68),
  photos: gallery('sam', 4),
  ducksSent: 23,
  ducksReceived: 16,
  connections: 9,
};
