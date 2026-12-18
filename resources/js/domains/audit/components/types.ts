import type { Paginated } from '@/shared/types';

export interface LogEntry {
    id: number;
    occurred_at: string;
    actor_label: string | null;
    impersonated_user_label: string | null;
    action: string;
    target_type: string | null;
    target_label: string | null;
    changes: string;
    ip_address: string | null;
}

export interface LogFilterValues {
    actor: string | null;
    action: string | null;
    target: string | null;
    from: string | null;
    to: string | null;
}

export interface AuditPageProps {
    logs: Paginated<LogEntry>;
    filters: LogFilterValues;
    actions: string[];
}

export interface ChainReport {
    checked: number;
    first_broken_id: number | null;
}
