import { SignSequence, HandPose, SignLanguage } from '@/types';

const CLOSED_FIST: HandPose = {
  fingers: [0, 0, 0, 0, 0],
  rotation: [0, 0, 0],
  position: [0, 0, 0],
};

const OPEN_HAND: HandPose = {
  fingers: [1, 1, 1, 1, 1],
  rotation: [0, 0, 0],
  position: [0, 0, 0],
};

const POINT_HAND: HandPose = {
  fingers: [0, 1, 0, 0, 0],
  rotation: [0, 0, 0],
  position: [0, 0, 0],
};

const THUMBS_UP: HandPose = {
  fingers: [1, 0, 0, 0, 0],
  rotation: [0, 0, 0],
  position: [0, 0, 0],
};

const FLAT_HAND: HandPose = {
  fingers: [1, 1, 1, 1, 1],
  rotation: [0.3, 0, 0],
  position: [0, 0, 0],
  spread: 0,
};

const C_HAND: HandPose = {
  fingers: [0.5, 0.5, 0.5, 0.5, 0.5],
  rotation: [0, 0, 0],
  position: [0, 0, 0],
};

// Fingerspelling alphabet (ASL)
export const FINGERSPELL_ALPHABET: Record<string, HandPose> = {
  a: { fingers: [1, 0, 0, 0, 0], rotation: [0, 0, 0], position: [0.3, 0.3, 0] },
  b: { fingers: [0, 1, 1, 1, 1], rotation: [0, 0, 0], position: [0.3, 0.4, 0], spread: 0 },
  c: { fingers: [0.5, 0.5, 0.5, 0.5, 0.5], rotation: [0, 0.3, 0], position: [0.3, 0.3, 0] },
  d: { fingers: [0.5, 1, 0, 0, 0], rotation: [0, 0, 0], position: [0.3, 0.4, 0] },
  e: { fingers: [0.3, 0.3, 0.3, 0.3, 0.3], rotation: [0, 0, 0], position: [0.3, 0.3, 0] },
  f: { fingers: [0.5, 0, 1, 1, 1], rotation: [0, 0, 0], position: [0.3, 0.3, 0] },
  g: { fingers: [0, 1, 0, 0, 0], rotation: [0, 0, -1.5], position: [0.3, 0.2, 0.2] },
  h: { fingers: [0, 1, 1, 0, 0], rotation: [0, 0, -1.5], position: [0.3, 0.2, 0.2] },
  i: { fingers: [0, 0, 0, 0, 1], rotation: [0, 0, 0], position: [0.3, 0.3, 0] },
  j: { fingers: [0, 0, 0, 0, 1], rotation: [0, 0, 0.5], position: [0.3, 0.3, 0] },
  k: { fingers: [1, 1, 1, 0, 0], rotation: [0.3, 0, 0], position: [0.3, 0.3, 0] },
  l: { fingers: [1, 1, 0, 0, 0], rotation: [0, 0, 0], position: [0.3, 0.4, 0] },
  m: { fingers: [0.3, 0.3, 0.3, 0, 0], rotation: [0, 0, 0], position: [0.3, 0.2, 0] },
  n: { fingers: [0.3, 0.3, 0, 0, 0], rotation: [0, 0, 0], position: [0.3, 0.2, 0] },
  o: { fingers: [0.5, 0.5, 0.5, 0.5, 0.5], rotation: [0, 0, 0], position: [0.3, 0.3, 0], spread: 0 },
  p: { fingers: [1, 1, 1, 0, 0], rotation: [0.5, 0, 0], position: [0.3, 0.2, 0.2] },
  q: { fingers: [1, 1, 0, 0, 0], rotation: [0.8, 0, 0], position: [0.3, 0.1, 0.2] },
  r: { fingers: [0, 1, 1, 0, 0], rotation: [0, 0, 0], position: [0.3, 0.4, 0], spread: 0 },
  s: { fingers: [0, 0, 0, 0, 0], rotation: [0, 0, 0], position: [0.3, 0.3, 0] },
  t: { fingers: [0.5, 0, 0, 0, 0], rotation: [0, 0, 0], position: [0.3, 0.3, 0] },
  u: { fingers: [0, 1, 1, 0, 0], rotation: [0, 0, 0], position: [0.3, 0.4, 0], spread: 0 },
  v: { fingers: [0, 1, 1, 0, 0], rotation: [0, 0, 0], position: [0.3, 0.4, 0], spread: 1 },
  w: { fingers: [0, 1, 1, 1, 0], rotation: [0, 0, 0], position: [0.3, 0.4, 0], spread: 1 },
  x: { fingers: [0, 0.7, 0, 0, 0], rotation: [0, 0, 0], position: [0.3, 0.3, 0] },
  y: { fingers: [1, 0, 0, 0, 1], rotation: [0, 0, 0], position: [0.3, 0.3, 0] },
  z: { fingers: [0, 1, 0, 0, 0], rotation: [0, 0, 0], position: [0.3, 0.3, 0] },
};

// Core ASL dictionary with ~100 common words
const ASL_DICTIONARY: Record<string, Omit<SignSequence, 'gloss'>> = {
  hello: {
    duration: 0.8,
    handShape: { left: CLOSED_FIST, right: { ...OPEN_HAND, position: [0.3, 0.5, 0.2] } },
    movement: { type: 'arc', amplitude: 0.3, speed: 1, direction: [1, 0, 0] },
    location: 'forehead',
  },
  hi: {
    duration: 0.6,
    handShape: { left: CLOSED_FIST, right: { ...OPEN_HAND, position: [0.4, 0.5, 0.2] } },
    movement: { type: 'wave', amplitude: 0.2, speed: 2, direction: [1, 0, 0] },
    location: 'neutral',
  },
  goodbye: {
    duration: 1.0,
    handShape: { left: CLOSED_FIST, right: { ...OPEN_HAND, position: [0.3, 0.4, 0.2] } },
    movement: { type: 'wave', amplitude: 0.2, speed: 1.5, direction: [0, 1, 0], repeat: 3 },
    location: 'neutral',
  },
  thank: {
    duration: 0.8,
    handShape: { left: CLOSED_FIST, right: { ...FLAT_HAND, position: [0, 0.2, 0.3] } },
    movement: { type: 'linear', amplitude: 0.3, speed: 1, direction: [0, 0, 1] },
    location: 'chin',
  },
  thanks: {
    duration: 0.8,
    handShape: { left: CLOSED_FIST, right: { ...FLAT_HAND, position: [0, 0.2, 0.3] } },
    movement: { type: 'linear', amplitude: 0.3, speed: 1, direction: [0, 0, 1] },
    location: 'chin',
  },
  you: {
    duration: 0.5,
    handShape: { left: CLOSED_FIST, right: { ...POINT_HAND, position: [0, 0, 0.4] } },
    movement: { type: 'linear', amplitude: 0.2, speed: 1, direction: [0, 0, 1] },
    location: 'neutral',
  },
  me: {
    duration: 0.5,
    handShape: { left: CLOSED_FIST, right: { ...POINT_HAND, position: [0, 0.2, 0] } },
    movement: { type: 'linear', amplitude: 0.1, speed: 1, direction: [0, 0, -1] },
    location: 'chest',
  },
  i: {
    duration: 0.4,
    handShape: { left: CLOSED_FIST, right: { ...POINT_HAND, position: [0, 0.2, 0] } },
    movement: { type: 'static', amplitude: 0, speed: 0 },
    location: 'chest',
  },
  we: {
    duration: 0.6,
    handShape: { left: CLOSED_FIST, right: { ...POINT_HAND, position: [0.2, 0.3, 0] } },
    movement: { type: 'arc', amplitude: 0.2, speed: 1, direction: [1, 0, 0] },
    location: 'chest',
  },
  yes: {
    duration: 0.6,
    handShape: { left: CLOSED_FIST, right: { ...CLOSED_FIST, position: [0.3, 0.3, 0] } },
    movement: { type: 'linear', amplitude: 0.15, speed: 2, direction: [0, -1, 0], repeat: 2 },
    location: 'neutral',
  },
  no: {
    duration: 0.5,
    handShape: { left: CLOSED_FIST, right: { fingers: [1, 1, 1, 0, 0], rotation: [0, 0, 0], position: [0.3, 0.3, 0] } },
    movement: { type: 'linear', amplitude: 0.1, speed: 3, direction: [0, 0, 0] },
    location: 'neutral',
  },
  please: {
    duration: 0.8,
    handShape: { left: CLOSED_FIST, right: { ...FLAT_HAND, position: [0, 0.1, 0] } },
    movement: { type: 'circular', amplitude: 0.15, speed: 1 },
    location: 'chest',
  },
  sorry: {
    duration: 0.8,
    handShape: { left: CLOSED_FIST, right: { ...CLOSED_FIST, position: [0, 0.1, 0] } },
    movement: { type: 'circular', amplitude: 0.12, speed: 1 },
    location: 'chest',
  },
  help: {
    duration: 0.7,
    handShape: {
      left: { ...FLAT_HAND, position: [-0.1, 0, 0] },
      right: { ...THUMBS_UP, position: [0, 0.1, 0] },
    },
    movement: { type: 'linear', amplitude: 0.2, speed: 1, direction: [0, 1, 0] },
    location: 'neutral',
  },
  love: {
    duration: 0.8,
    handShape: {
      left: { ...CLOSED_FIST, position: [-0.15, 0.1, 0] },
      right: { ...CLOSED_FIST, position: [0.15, 0.1, 0] },
    },
    movement: { type: 'static', amplitude: 0, speed: 0 },
    location: 'chest',
  },
  like: {
    duration: 0.6,
    handShape: { left: CLOSED_FIST, right: { fingers: [1, 0, 1, 0, 0], rotation: [0, 0, 0], position: [0, 0.1, 0] } },
    movement: { type: 'linear', amplitude: 0.15, speed: 1, direction: [0, 0, 1] },
    location: 'chest',
  },
  want: {
    duration: 0.7,
    handShape: {
      left: { ...OPEN_HAND, position: [-0.2, 0, 0.3], rotation: [0.5, 0, 0] },
      right: { ...OPEN_HAND, position: [0.2, 0, 0.3], rotation: [0.5, 0, 0] },
    },
    movement: { type: 'linear', amplitude: 0.15, speed: 1, direction: [0, 0, -1] },
    location: 'neutral',
  },
  need: {
    duration: 0.6,
    handShape: { left: CLOSED_FIST, right: { fingers: [0, 0.7, 0, 0, 0], rotation: [0, 0, 0], position: [0.2, 0.2, 0] } },
    movement: { type: 'linear', amplitude: 0.15, speed: 2, direction: [0, -1, 0], repeat: 2 },
    location: 'neutral',
  },
  know: {
    duration: 0.5,
    handShape: { left: CLOSED_FIST, right: { ...FLAT_HAND, position: [0.1, 0.5, 0.1] } },
    movement: { type: 'static', amplitude: 0, speed: 0 },
    location: 'forehead',
  },
  understand: {
    duration: 0.7,
    handShape: { left: CLOSED_FIST, right: { ...POINT_HAND, position: [0.1, 0.5, 0.1] } },
    movement: { type: 'linear', amplitude: 0.1, speed: 2, direction: [0, 1, 0] },
    location: 'forehead',
  },
  think: {
    duration: 0.6,
    handShape: { left: CLOSED_FIST, right: { ...POINT_HAND, position: [0.1, 0.5, 0.1] } },
    movement: { type: 'static', amplitude: 0, speed: 0 },
    location: 'forehead',
  },
  see: {
    duration: 0.6,
    handShape: { left: CLOSED_FIST, right: { fingers: [0, 1, 1, 0, 0], rotation: [0, 0, 0], position: [0.1, 0.4, 0.2] } },
    movement: { type: 'linear', amplitude: 0.2, speed: 1, direction: [0, 0, 1] },
    location: 'nose',
  },
  hear: {
    duration: 0.5,
    handShape: { left: CLOSED_FIST, right: { ...POINT_HAND, position: [0.2, 0.4, 0] } },
    movement: { type: 'static', amplitude: 0, speed: 0 },
    location: 'ear',
  },
  eat: {
    duration: 0.7,
    handShape: { left: CLOSED_FIST, right: { ...C_HAND, position: [0, 0.2, 0.2] } },
    movement: { type: 'linear', amplitude: 0.1, speed: 2, direction: [0, 0, -1], repeat: 2 },
    location: 'mouth',
  },
  drink: {
    duration: 0.7,
    handShape: { left: CLOSED_FIST, right: { ...C_HAND, position: [0, 0.2, 0.2] } },
    movement: { type: 'arc', amplitude: 0.15, speed: 1, direction: [0, 1, 0] },
    location: 'mouth',
  },
  work: {
    duration: 0.8,
    handShape: {
      left: { ...CLOSED_FIST, position: [-0.15, 0, 0] },
      right: { ...CLOSED_FIST, position: [0.15, 0.1, 0] },
    },
    movement: { type: 'linear', amplitude: 0.1, speed: 2, direction: [0, -1, 0], repeat: 2 },
    location: 'neutral',
  },
  school: {
    duration: 0.7,
    handShape: {
      left: { ...FLAT_HAND, position: [-0.15, 0, 0] },
      right: { ...FLAT_HAND, position: [0.15, 0.15, 0] },
    },
    movement: { type: 'linear', amplitude: 0.1, speed: 2, direction: [0, -1, 0], repeat: 2 },
    location: 'neutral',
  },
  home: {
    duration: 0.7,
    handShape: { left: CLOSED_FIST, right: { ...C_HAND, position: [0.1, 0.3, 0] } },
    movement: { type: 'linear', amplitude: 0.15, speed: 1, direction: [0.5, 0.5, 0] },
    location: 'chin',
  },
  family: {
    duration: 0.9,
    handShape: {
      left: { fingers: [0, 1, 0, 0, 0], rotation: [0, 0, 0], position: [-0.1, 0.2, 0.2] },
      right: { fingers: [0, 1, 0, 0, 0], rotation: [0, 0, 0], position: [0.1, 0.2, 0.2] },
    },
    movement: { type: 'circular', amplitude: 0.2, speed: 1 },
    location: 'neutral',
  },
  friend: {
    duration: 0.7,
    handShape: {
      left: { fingers: [0, 0.7, 0, 0, 0], rotation: [0, 0, 0.5], position: [-0.05, 0.1, 0.2] },
      right: { fingers: [0, 0.7, 0, 0, 0], rotation: [0, 0, -0.5], position: [0.05, 0.1, 0.2] },
    },
    movement: { type: 'linear', amplitude: 0.05, speed: 1, direction: [0, 0, 0] },
    location: 'neutral',
  },
  good: {
    duration: 0.6,
    handShape: { left: CLOSED_FIST, right: { ...FLAT_HAND, position: [0, 0.2, 0.3] } },
    movement: { type: 'linear', amplitude: 0.2, speed: 1, direction: [0, -1, 1] },
    location: 'chin',
  },
  bad: {
    duration: 0.6,
    handShape: { left: CLOSED_FIST, right: { ...FLAT_HAND, position: [0, 0.2, 0.3] } },
    movement: { type: 'linear', amplitude: 0.2, speed: 1, direction: [0, -1, 0] },
    location: 'chin',
  },
  happy: {
    duration: 0.7,
    handShape: { left: CLOSED_FIST, right: { ...FLAT_HAND, position: [0, 0.1, 0] } },
    movement: { type: 'circular', amplitude: 0.15, speed: 1.5 },
    location: 'chest',
  },
  sad: {
    duration: 0.8,
    handShape: {
      left: { ...OPEN_HAND, position: [-0.15, 0.4, 0.15] },
      right: { ...OPEN_HAND, position: [0.15, 0.4, 0.15] },
    },
    movement: { type: 'linear', amplitude: 0.15, speed: 0.7, direction: [0, -1, 0] },
    location: 'neutral',
  },
  big: {
    duration: 0.7,
    handShape: {
      left: { ...OPEN_HAND, position: [-0.2, 0.2, 0.2], rotation: [0, 0.3, 0] },
      right: { ...OPEN_HAND, position: [0.2, 0.2, 0.2], rotation: [0, -0.3, 0] },
    },
    movement: { type: 'linear', amplitude: 0.2, speed: 1, direction: [1, 0, 0] },
    location: 'neutral',
  },
  small: {
    duration: 0.7,
    handShape: {
      left: { ...FLAT_HAND, position: [-0.1, 0.2, 0.2] },
      right: { ...FLAT_HAND, position: [0.1, 0.2, 0.2] },
    },
    movement: { type: 'linear', amplitude: 0.1, speed: 1, direction: [-1, 0, 0] },
    location: 'neutral',
  },
  name: {
    duration: 0.7,
    handShape: {
      left: { fingers: [0, 1, 1, 0, 0], rotation: [0, 0, 0], position: [-0.1, 0.2, 0.2] },
      right: { fingers: [0, 1, 1, 0, 0], rotation: [0, 0, 0], position: [0.1, 0.25, 0.2] },
    },
    movement: { type: 'linear', amplitude: 0.05, speed: 1.5, direction: [1, 0, 0], repeat: 2 },
    location: 'neutral',
  },
  what: {
    duration: 0.6,
    handShape: {
      left: { ...OPEN_HAND, position: [-0.15, 0.1, 0.2] },
      right: { ...OPEN_HAND, position: [0.15, 0.1, 0.2] },
    },
    movement: { type: 'shake', amplitude: 0.1, speed: 2 },
    location: 'neutral',
  },
  where: {
    duration: 0.5,
    handShape: { left: CLOSED_FIST, right: { ...POINT_HAND, position: [0.2, 0.3, 0.2] } },
    movement: { type: 'shake', amplitude: 0.1, speed: 2 },
    location: 'neutral',
  },
  when: {
    duration: 0.7,
    handShape: {
      left: { ...POINT_HAND, position: [-0.1, 0.2, 0.2] },
      right: { ...POINT_HAND, position: [0.1, 0.2, 0.2] },
    },
    movement: { type: 'circular', amplitude: 0.1, speed: 1 },
    location: 'neutral',
  },
  who: {
    duration: 0.6,
    handShape: { left: CLOSED_FIST, right: { ...POINT_HAND, position: [0, 0.3, 0.15] } },
    movement: { type: 'circular', amplitude: 0.05, speed: 1.5 },
    location: 'chin',
  },
  why: {
    duration: 0.7,
    handShape: { left: CLOSED_FIST, right: { fingers: [0, 1, 1, 1, 0], rotation: [0, 0, 0], position: [0.1, 0.5, 0.1] } },
    movement: { type: 'linear', amplitude: 0.15, speed: 1, direction: [0, 0, 1] },
    location: 'forehead',
  },
  how: {
    duration: 0.7,
    handShape: {
      left: { ...CLOSED_FIST, position: [-0.1, 0.1, 0.2], rotation: [0, 0, 0.5] },
      right: { ...CLOSED_FIST, position: [0.1, 0.1, 0.2], rotation: [0, 0, -0.5] },
    },
    movement: { type: 'arc', amplitude: 0.2, speed: 1, direction: [0, 1, 0] },
    location: 'neutral',
  },
  time: {
    duration: 0.5,
    handShape: { left: CLOSED_FIST, right: { ...POINT_HAND, position: [-0.1, 0.2, 0] } },
    movement: { type: 'static', amplitude: 0, speed: 0 },
    location: 'neutral',
  },
  today: {
    duration: 0.7,
    handShape: {
      left: { ...FLAT_HAND, position: [-0.15, 0, 0.15] },
      right: { ...FLAT_HAND, position: [0.15, 0.1, 0.15] },
    },
    movement: { type: 'linear', amplitude: 0.1, speed: 1, direction: [0, -1, 0] },
    location: 'neutral',
  },
  tomorrow: {
    duration: 0.7,
    handShape: { left: CLOSED_FIST, right: { ...THUMBS_UP, position: [0.1, 0.4, 0] } },
    movement: { type: 'linear', amplitude: 0.15, speed: 1, direction: [0, 0, 1] },
    location: 'chin',
  },
  water: {
    duration: 0.6,
    handShape: { left: CLOSED_FIST, right: { fingers: [0, 0, 1, 0, 0], rotation: [0, 0, 0], position: [0, 0.3, 0.1] } },
    movement: { type: 'linear', amplitude: 0.05, speed: 2, direction: [0, -1, 0], repeat: 2 },
    location: 'chin',
  },
  food: {
    duration: 0.6,
    handShape: { left: CLOSED_FIST, right: { ...C_HAND, position: [0, 0.2, 0.2] } },
    movement: { type: 'linear', amplitude: 0.1, speed: 2, direction: [0, 0, -1], repeat: 2 },
    location: 'mouth',
  },
  go: {
    duration: 0.6,
    handShape: {
      left: { ...POINT_HAND, position: [-0.1, 0.2, 0.2] },
      right: { ...POINT_HAND, position: [0.1, 0.2, 0.2] },
    },
    movement: { type: 'linear', amplitude: 0.3, speed: 1.5, direction: [0, 0, 1] },
    location: 'neutral',
  },
  come: {
    duration: 0.6,
    handShape: {
      left: { ...POINT_HAND, position: [-0.1, 0.2, 0.3] },
      right: { ...POINT_HAND, position: [0.1, 0.2, 0.3] },
    },
    movement: { type: 'linear', amplitude: 0.3, speed: 1.5, direction: [0, 0, -1] },
    location: 'neutral',
  },
  have: {
    duration: 0.6,
    handShape: {
      left: CLOSED_FIST,
      right: { ...OPEN_HAND, position: [0, 0.1, 0], rotation: [0.5, 0, 0] },
    },
    movement: { type: 'linear', amplitude: 0.1, speed: 1, direction: [0, 0, -1] },
    location: 'chest',
  },
  make: {
    duration: 0.7,
    handShape: {
      left: { ...CLOSED_FIST, position: [-0.05, 0.1, 0.15] },
      right: { ...CLOSED_FIST, position: [0.05, 0.15, 0.15] },
    },
    movement: { type: 'linear', amplitude: 0.1, speed: 1.5, direction: [0, -0.5, 0], repeat: 2 },
    location: 'neutral',
  },
  give: {
    duration: 0.7,
    handShape: {
      left: CLOSED_FIST,
      right: { ...OPEN_HAND, position: [0, 0.1, 0.1], rotation: [0.3, 0, 0] },
    },
    movement: { type: 'linear', amplitude: 0.25, speed: 1, direction: [0, 0, 1] },
    location: 'neutral',
  },
  take: {
    duration: 0.7,
    handShape: {
      left: CLOSED_FIST,
      right: { ...OPEN_HAND, position: [0, 0.1, 0.3], rotation: [0.3, 0, 0] },
    },
    movement: { type: 'linear', amplitude: 0.25, speed: 1, direction: [0, 0, -1] },
    location: 'neutral',
  },
  language: {
    duration: 0.8,
    handShape: {
      left: { ...THUMBS_UP, position: [-0.2, 0.2, 0.2] },
      right: { ...THUMBS_UP, position: [0.2, 0.2, 0.2] },
    },
    movement: { type: 'shake', amplitude: 0.15, speed: 1 },
    location: 'neutral',
  },
  sign: {
    duration: 0.8,
    handShape: {
      left: { ...POINT_HAND, position: [-0.15, 0.2, 0.2] },
      right: { ...POINT_HAND, position: [0.15, 0.2, 0.2] },
    },
    movement: { type: 'circular', amplitude: 0.15, speed: 1 },
    location: 'neutral',
  },
  speak: {
    duration: 0.7,
    handShape: { left: CLOSED_FIST, right: { fingers: [0, 1, 1, 1, 1], rotation: [0, 0, 0], position: [0, 0.25, 0.15] } },
    movement: { type: 'linear', amplitude: 0.1, speed: 2, direction: [0, 0, 1], repeat: 2 },
    location: 'chin',
  },
  talk: {
    duration: 0.7,
    handShape: { left: CLOSED_FIST, right: { fingers: [0, 1, 1, 1, 1], rotation: [0, 0, 0], position: [0, 0.25, 0.15] } },
    movement: { type: 'linear', amplitude: 0.1, speed: 2, direction: [0, 0, 1], repeat: 2 },
    location: 'chin',
  },
  word: {
    duration: 0.6,
    handShape: {
      left: { ...POINT_HAND, position: [-0.05, 0.2, 0.2] },
      right: { fingers: [1, 1, 0, 0, 0], rotation: [0, 0, 0], position: [0.05, 0.2, 0.2] },
    },
    movement: { type: 'static', amplitude: 0, speed: 0 },
    location: 'neutral',
  },
  learn: {
    duration: 0.8,
    handShape: {
      left: { ...FLAT_HAND, position: [-0.1, 0, 0.2] },
      right: { ...OPEN_HAND, position: [0, 0.1, 0.2] },
    },
    movement: { type: 'linear', amplitude: 0.2, speed: 1, direction: [0, 1, 0] },
    location: 'forehead',
  },
  teach: {
    duration: 0.8,
    handShape: {
      left: { ...C_HAND, position: [-0.2, 0.4, 0.2] },
      right: { ...C_HAND, position: [0.2, 0.4, 0.2] },
    },
    movement: { type: 'linear', amplitude: 0.15, speed: 1.5, direction: [0, 0, 1], repeat: 2 },
    location: 'forehead',
  },
  people: {
    duration: 0.7,
    handShape: {
      left: { fingers: [0, 0, 1, 0, 0], rotation: [0, 0, 0], position: [-0.15, 0.1, 0.2] },
      right: { fingers: [0, 0, 1, 0, 0], rotation: [0, 0, 0], position: [0.15, 0.1, 0.2] },
    },
    movement: { type: 'circular', amplitude: 0.1, speed: 1 },
    location: 'neutral',
  },
  world: {
    duration: 0.9,
    handShape: {
      left: { fingers: [0, 0, 0, 0, 0], rotation: [0, 0, 0], position: [-0.05, 0.2, 0.2] },
      right: { fingers: [0, 0, 0, 0, 0], rotation: [0, 0, 0], position: [0.05, 0.2, 0.2] },
    },
    movement: { type: 'circular', amplitude: 0.15, speed: 0.8 },
    location: 'neutral',
  },
  beautiful: {
    duration: 0.8,
    handShape: { left: CLOSED_FIST, right: { ...OPEN_HAND, position: [0, 0.3, 0.15] } },
    movement: { type: 'circular', amplitude: 0.12, speed: 1 },
    location: 'neutral',
  },
  important: {
    duration: 0.8,
    handShape: {
      left: { fingers: [0, 1, 0, 0, 0], rotation: [0.5, 0, 0], position: [-0.05, 0, 0.15] },
      right: { fingers: [0, 1, 0, 0, 0], rotation: [0.5, 0, 0], position: [0.05, 0, 0.15] },
    },
    movement: { type: 'linear', amplitude: 0.2, speed: 1, direction: [0, 1, 0] },
    location: 'neutral',
  },
  new: {
    duration: 0.6,
    handShape: {
      left: { ...FLAT_HAND, position: [-0.1, 0, 0.15] },
      right: { ...FLAT_HAND, position: [0.1, 0.05, 0.2], rotation: [0.3, 0, 0] },
    },
    movement: { type: 'arc', amplitude: 0.15, speed: 1, direction: [1, 0, 0] },
    location: 'neutral',
  },
  old: {
    duration: 0.6,
    handShape: { left: CLOSED_FIST, right: { ...C_HAND, position: [0, 0.25, 0.1] } },
    movement: { type: 'linear', amplitude: 0.15, speed: 1, direction: [0, -1, 0] },
    location: 'chin',
  },
  now: {
    duration: 0.5,
    handShape: {
      left: { ...FLAT_HAND, position: [-0.1, 0.1, 0.15], rotation: [0.5, 0, 0] },
      right: { ...FLAT_HAND, position: [0.1, 0.1, 0.15], rotation: [0.5, 0, 0] },
    },
    movement: { type: 'linear', amplitude: 0.1, speed: 1.5, direction: [0, -1, 0] },
    location: 'neutral',
  },
  here: {
    duration: 0.5,
    handShape: {
      left: { ...FLAT_HAND, position: [-0.15, 0, 0.15], rotation: [0.5, 0, 0] },
      right: { ...FLAT_HAND, position: [0.15, 0, 0.15], rotation: [0.5, 0, 0] },
    },
    movement: { type: 'circular', amplitude: 0.08, speed: 1.5 },
    location: 'neutral',
  },
  there: {
    duration: 0.5,
    handShape: { left: CLOSED_FIST, right: { ...POINT_HAND, position: [0.2, 0.2, 0.3] } },
    movement: { type: 'static', amplitude: 0, speed: 0 },
    location: 'neutral',
  },
  with: {
    duration: 0.5,
    handShape: {
      left: { ...CLOSED_FIST, position: [-0.05, 0.1, 0.2] },
      right: { ...CLOSED_FIST, position: [0.05, 0.1, 0.2] },
    },
    movement: { type: 'static', amplitude: 0, speed: 0 },
    location: 'neutral',
  },
  for: {
    duration: 0.6,
    handShape: { left: CLOSED_FIST, right: { ...POINT_HAND, position: [0.1, 0.4, 0.15] } },
    movement: { type: 'linear', amplitude: 0.15, speed: 1, direction: [0, 0, 1] },
    location: 'forehead',
  },
  about: {
    duration: 0.6,
    handShape: {
      left: { ...POINT_HAND, position: [-0.05, 0.1, 0.2] },
      right: { ...POINT_HAND, position: [0.15, 0.15, 0.2] },
    },
    movement: { type: 'circular', amplitude: 0.1, speed: 1 },
    location: 'neutral',
  },
  the: {
    duration: 0.3,
    handShape: { left: CLOSED_FIST, right: { fingers: [1, 0, 0, 0, 0], rotation: [0, 0, -0.5], position: [0.2, 0.2, 0.2] } },
    movement: { type: 'linear', amplitude: 0.1, speed: 1, direction: [1, 0, 0] },
    location: 'neutral',
  },
  a: {
    duration: 0.3,
    handShape: { left: CLOSED_FIST, right: { ...CLOSED_FIST, position: [0.2, 0.2, 0.2] } },
    movement: { type: 'linear', amplitude: 0.05, speed: 1, direction: [1, 0, 0] },
    location: 'neutral',
  },
  is: {
    duration: 0.4,
    handShape: { left: CLOSED_FIST, right: { fingers: [0, 0, 0, 0, 1], rotation: [0, 0, 0], position: [0, 0.2, 0.15] } },
    movement: { type: 'linear', amplitude: 0.1, speed: 1, direction: [0, 0, 1] },
    location: 'chin',
  },
  are: {
    duration: 0.4,
    handShape: { left: CLOSED_FIST, right: { fingers: [0, 0, 0, 0, 0], rotation: [0, 0, 0], position: [0, 0.2, 0.15] } },
    movement: { type: 'linear', amplitude: 0.1, speed: 1, direction: [0, 0, 1] },
    location: 'chin',
  },
  not: {
    duration: 0.5,
    handShape: { left: CLOSED_FIST, right: { ...THUMBS_UP, position: [0, 0.2, 0.15] } },
    movement: { type: 'linear', amplitude: 0.15, speed: 1.5, direction: [0, 0, 1] },
    location: 'chin',
  },
  can: {
    duration: 0.5,
    handShape: {
      left: { ...CLOSED_FIST, position: [-0.1, 0.1, 0.15] },
      right: { ...CLOSED_FIST, position: [0.1, 0.1, 0.15] },
    },
    movement: { type: 'linear', amplitude: 0.1, speed: 1, direction: [0, -1, 0] },
    location: 'neutral',
  },
  will: {
    duration: 0.5,
    handShape: { left: CLOSED_FIST, right: { ...FLAT_HAND, position: [0.1, 0.3, 0.1] } },
    movement: { type: 'linear', amplitude: 0.2, speed: 1, direction: [0, 0, 1] },
    location: 'neutral',
  },
  do: {
    duration: 0.6,
    handShape: {
      left: { ...C_HAND, position: [-0.15, 0, 0.15] },
      right: { ...C_HAND, position: [0.15, 0, 0.15] },
    },
    movement: { type: 'linear', amplitude: 0.15, speed: 1, direction: [1, 0, 0] },
    location: 'neutral',
  },
  more: {
    duration: 0.6,
    handShape: {
      left: { ...C_HAND, position: [-0.1, 0.1, 0.2] },
      right: { ...C_HAND, position: [0.1, 0.1, 0.2] },
    },
    movement: { type: 'linear', amplitude: 0.1, speed: 1.5, direction: [0, 0, 0], repeat: 2 },
    location: 'neutral',
  },
  very: {
    duration: 0.6,
    handShape: {
      left: { fingers: [0, 0, 1, 0, 0], rotation: [0.3, 0, 0.5], position: [-0.1, 0.2, 0.2] },
      right: { fingers: [0, 0, 1, 0, 0], rotation: [0.3, 0, -0.5], position: [0.1, 0.2, 0.2] },
    },
    movement: { type: 'linear', amplitude: 0.15, speed: 1, direction: [0, 0, 0] },
    location: 'neutral',
  },
  all: {
    duration: 0.7,
    handShape: {
      left: { ...FLAT_HAND, position: [-0.1, 0.1, 0.15] },
      right: { ...OPEN_HAND, position: [0.2, 0.2, 0.15] },
    },
    movement: { type: 'circular', amplitude: 0.15, speed: 1 },
    location: 'neutral',
  },
  deaf: {
    duration: 0.6,
    handShape: { left: CLOSED_FIST, right: { ...POINT_HAND, position: [0.1, 0.35, 0.1] } },
    movement: { type: 'linear', amplitude: 0.1, speed: 1, direction: [0, -0.5, 0] },
    location: 'ear',
  },
  welcome: {
    duration: 0.8,
    handShape: { left: CLOSED_FIST, right: { ...OPEN_HAND, position: [0.3, 0.2, 0.2] } },
    movement: { type: 'arc', amplitude: 0.25, speed: 1, direction: [0, 0, -1] },
    location: 'neutral',
  },
  again: {
    duration: 0.6,
    handShape: {
      left: { ...FLAT_HAND, position: [-0.1, 0, 0.15], rotation: [0.5, 0, 0] },
      right: { ...OPEN_HAND, position: [0.1, 0.15, 0.15], rotation: [0.5, 0, 0] },
    },
    movement: { type: 'arc', amplitude: 0.15, speed: 1.5, direction: [0, -1, 0] },
    location: 'neutral',
  },
  video: {
    duration: 0.7,
    handShape: {
      left: { ...FLAT_HAND, position: [-0.15, 0.1, 0.15] },
      right: { ...OPEN_HAND, position: [0.15, 0.15, 0.15] },
    },
    movement: { type: 'wave', amplitude: 0.1, speed: 1.5 },
    location: 'neutral',
  },
  music: {
    duration: 0.8,
    handShape: {
      left: { ...FLAT_HAND, position: [-0.2, 0.05, 0.15] },
      right: { ...OPEN_HAND, position: [0, 0.15, 0.2] },
    },
    movement: { type: 'wave', amplitude: 0.2, speed: 1 },
    location: 'neutral',
  },
  practice: {
    duration: 0.8,
    handShape: {
      left: { ...POINT_HAND, position: [-0.05, 0.1, 0.2] },
      right: { ...CLOSED_FIST, position: [0.1, 0.1, 0.15] },
    },
    movement: { type: 'linear', amplitude: 0.1, speed: 2, direction: [1, 0, 0], repeat: 3 },
    location: 'neutral',
  },
  try: {
    duration: 0.6,
    handShape: {
      left: CLOSED_FIST,
      right: { fingers: [1, 0, 0, 0, 0], rotation: [0, 0, 0], position: [0.1, 0.1, 0.15] },
    },
    movement: { type: 'linear', amplitude: 0.15, speed: 1, direction: [0, 0, 1] },
    location: 'neutral',
  },
  start: {
    duration: 0.6,
    handShape: {
      left: { ...OPEN_HAND, position: [-0.05, 0.1, 0.2] },
      right: { ...POINT_HAND, position: [0.05, 0.15, 0.2] },
    },
    movement: { type: 'linear', amplitude: 0.1, speed: 1.5, direction: [0, 0, 0] },
    location: 'neutral',
  },
  stop: {
    duration: 0.5,
    handShape: {
      left: { ...FLAT_HAND, position: [-0.1, 0.05, 0.15], rotation: [0.5, 0, 0] },
      right: { ...FLAT_HAND, position: [0.1, 0.2, 0.2], rotation: [0, 0, 0] },
    },
    movement: { type: 'linear', amplitude: 0.15, speed: 2, direction: [0, -1, 0] },
    location: 'neutral',
  },
  wait: {
    duration: 0.8,
    handShape: {
      left: { ...OPEN_HAND, position: [-0.2, 0.1, 0.2], rotation: [0.5, 0, 0] },
      right: { ...OPEN_HAND, position: [0.2, 0.1, 0.2], rotation: [0.5, 0, 0] },
    },
    movement: { type: 'wave', amplitude: 0.05, speed: 1 },
    location: 'neutral',
  },
  different: {
    duration: 0.7,
    handShape: {
      left: { ...POINT_HAND, position: [-0.1, 0.15, 0.2] },
      right: { ...POINT_HAND, position: [0.1, 0.15, 0.2] },
    },
    movement: { type: 'linear', amplitude: 0.2, speed: 1, direction: [1, 0, 0] },
    location: 'neutral',
  },
  same: {
    duration: 0.6,
    handShape: {
      left: { ...POINT_HAND, position: [-0.1, 0.1, 0.2] },
      right: { ...POINT_HAND, position: [0.1, 0.1, 0.2] },
    },
    movement: { type: 'linear', amplitude: 0.05, speed: 1, direction: [0, 0, 0] },
    location: 'neutral',
  },
};

// Stop words that are often dropped in sign language
const STOP_WORDS = new Set(['the', 'a', 'an', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'to', 'of', 'in', 'it', 'its']);

export function textToSignSequences(text: string, _language: SignLanguage = 'ASL'): SignSequence[] {
  const words = text.toLowerCase().replace(/[^\w\s]/g, '').split(/\s+/).filter(Boolean);
  const sequences: SignSequence[] = [];

  for (const word of words) {
    // Skip common stop words (ASL grammar)
    if (STOP_WORDS.has(word) && sequences.length > 0) continue;

    const entry = ASL_DICTIONARY[word];
    if (entry) {
      sequences.push({ gloss: word.toUpperCase(), ...entry });
    } else {
      // Fingerspell unknown words
      for (const letter of word) {
        const handPose = FINGERSPELL_ALPHABET[letter];
        if (handPose) {
          sequences.push({
            gloss: letter.toUpperCase(),
            duration: 0.4,
            handShape: { left: CLOSED_FIST, right: { ...handPose } },
            movement: { type: 'static', amplitude: 0, speed: 0 },
            location: 'neutral',
            isFingerspell: true,
            letter,
          });
        }
      }
    }
  }

  return sequences;
}

export function getDictionaryWords(): string[] {
  return Object.keys(ASL_DICTIONARY);
}

export { ASL_DICTIONARY };
