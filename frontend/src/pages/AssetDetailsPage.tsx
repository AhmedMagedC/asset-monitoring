import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getAssetById } from '../services/assetService';
import { getLatestReading } from '../services/sensorReadingService';
import type { Asset, SensorReading } from '../types/models';
import { StatusBadge } from '../components/StatusBadge';

export function AssetDetailsPage() {
    const { id } = useParams<{ id: string }>();
    const assetId = Number(id);

    const [asset, setAsset] = useState<Asset | null>(null);
    const [reading, setReading] = useState<SensorReading | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([getAssetById(assetId), getLatestReading(assetId)])
            .then(([assetData, readingData]) => {
                setAsset(assetData);
                setReading(readingData);
            })
            .finally(() => setLoading(false));
    }, [assetId]);

    if (loading) return <p>Loading...</p>;
    if (!asset) return <p>Asset not found.</p>;

    return (
        <div>
            <h1>{asset.name}</h1>
            <p>Type: {asset.type}</p>
            <p>
                Status: <StatusBadge status={asset.status} />
            </p>

            <h2>Latest Sensor Reading</h2>
            {reading ? (
                <ul>
                    <li>Temperature: {reading.temperature}°C</li>
                    <li>Pressure: {reading.pressure}</li>
                    <li>Timestamp: {new Date(reading.timestamp).toLocaleString()}</li>
                </ul>
            ) : (
                <p>No sensor readings yet for this asset.</p>
            )}
        </div>
    );
}