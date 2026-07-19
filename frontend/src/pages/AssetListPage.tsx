import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllAssets } from '../services/assetService';
import type { Asset } from '../types/models';
import { StatusBadge } from '../components/StatusBadge';

export function AssetListPage() {
    const [assets, setAssets] = useState<Asset[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getAllAssets()
            .then(setAssets)
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <p>Loading assets...</p>;

    return (
        <div>
            <h1>Assets</h1>
            <table border={1} cellPadding={8} style={{ borderCollapse: 'collapse' }}>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Type</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {assets.map((asset) => (
                        <tr key={asset.id}>
                            <td>
                                <Link to={`/assets/${asset.id}`}>{asset.name}</Link>
                            </td>
                            <td>{asset.type}</td>
                            <td>
                                <StatusBadge status={asset.status} />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}