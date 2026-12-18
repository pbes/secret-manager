/** One screenshot-led section of the one-pager; every key below is a translation key. */
export interface Feature {
    id: string;
    shot: string;
    title: string;
    body: string;
    points: string[];
}

const feature = (id: string, shot: string): Feature => ({
    id,
    shot,
    title: `onepager.${id}.title`,
    body: `onepager.${id}.body`,
    points: [1, 2, 3].map((n) => `onepager.${id}.point${n}`),
});

export const FEATURES: Feature[] = [
    feature('directory', 'home'),
    feature('reveal', 'reveal'),
    feature('expiry', 'history'),
    feature('access', 'members'),
    feature('log', 'log'),
    feature('people', 'users'),
];

export const DETAILS = [
    { id: 'search', shot: 'search' },
    { id: 'trash', shot: 'trash' },
];

export const EXTRAS = ['themes', 'languages', 'docker', 'rotation'].map((id) => ({
    id,
    title: `onepager.extra.${id}.title`,
    body: `onepager.extra.${id}.body`,
}));
