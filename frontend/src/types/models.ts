export type AssetType = 'PUMP' | 'MOTOR' | 'CONVEYOR';

export type AssetStatus = 'RUNNING' | 'STOPPED' | 'ALARM';

export interface Asset {
    id: number;
    name: string;
    type: AssetType;
    status: AssetStatus;
}

export interface SensorReading {
    id: number;
    assetId: number;
    temperature: number;
    pressure: number;
    timestamp: string;
}