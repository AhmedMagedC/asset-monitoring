import { apiClient } from '../api/client';
import type { Asset } from '../types/models';

export async function getAllAssets(): Promise<Asset[]> {
    const response = await apiClient.get<Asset[]>('/assets');
    return response.data;
}

export async function getAssetById(id: number): Promise<Asset> {
    const response = await apiClient.get<Asset>(`/assets/${id}`);
    return response.data;
}