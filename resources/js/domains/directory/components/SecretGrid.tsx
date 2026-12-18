import { type Secret, SecretCard } from '@/domains/secrets';

import { CardGrid } from './CardGrid';

export function SecretGrid({ secrets, canReveal }: { secrets: Secret[]; canReveal: boolean }) {
    return (
        <CardGrid columns={2}>
            {secrets.map((secret) => (
                <SecretCard key={secret.id} secret={secret} canReveal={canReveal} />
            ))}
        </CardGrid>
    );
}
