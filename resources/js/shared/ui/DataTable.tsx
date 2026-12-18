import type { ReactNode } from 'react';

import { Card } from './Card';

export interface DataTableProps {
    columns: string[];
    minWidth: string;
    children: ReactNode;
}

/** A card holding a table; an empty column name renders as an unlabeled actions column. */
export function DataTable({ columns, minWidth, children }: DataTableProps) {
    return (
        <Card className="overflow-x-auto">
            <table className="w-full" style={{ minWidth }}>
                <thead className="bg-panel">
                    <tr>
                        {columns.map((column, index) => (
                            <th key={column || index} className="px-4 py-2 text-left text-sm font-normal text-ink-3">
                                {column}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>{children}</tbody>
            </table>
        </Card>
    );
}
