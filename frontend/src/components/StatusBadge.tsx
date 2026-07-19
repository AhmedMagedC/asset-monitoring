import type { AssetStatus } from '../types/models';

interface StatusBadgeProps {
    status: AssetStatus;
}

const statusColors: Record<AssetStatus, string> = {
    RUNNING: '#2e7d32', // green
    STOPPED: '#757575', // grey
    ALARM: '#c62828',   // red
};

export function StatusBadge({ status }: StatusBadgeProps) {
    return (
        <span
            style={{
                backgroundColor: statusColors[status],
                color: 'white',
                padding: '2px 8px',
                borderRadius: '4px',
                fontSize: '0.85em',
            }}
        >
            {status}
        </span>
    );
}