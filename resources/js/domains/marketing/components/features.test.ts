import { expect, it } from 'vitest';

import { translate } from '@/shared/i18n/translations';

import { DETAILS, EXTRAS, FEATURES } from './features';

const keys = [
    ...FEATURES.flatMap((feature) => [feature.title, feature.body, `onepager.${feature.id}.alt`, ...feature.points]),
    ...DETAILS.flatMap(({ id }) => ['title', 'body', 'alt'].map((part) => `onepager.${id}.${part}`)),
    ...EXTRAS.flatMap((extra) => [extra.title, extra.body]),
];

it('has English copy for every one-pager section', () => {
    expect(keys.filter((key) => translate('en', key) === key)).toEqual([]);
});
