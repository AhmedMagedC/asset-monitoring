import { apiClient } from '../api/client';
import type { SensorReading } from '../types/models';

export async function getLatestReading(assetId: number): Promise<SensorReading> {
    const response = await apiClient.get<SensorReading>(`/assets/${assetId}/readings/latest`);
    return response.data;
}