package com.example.sensors.services;

import com.example.sensors.models.SensorReading;
import com.example.sensors.repositories.SensorReadingRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class SensorReadingService {

    private final SensorReadingRepository sensorReadingRepository;

    public SensorReadingService(SensorReadingRepository sensorReadingRepository) {
        this.sensorReadingRepository = sensorReadingRepository;
    }

    public Optional<SensorReading> getLatestReadingForAsset(Long assetId) {
        return sensorReadingRepository.findFirstByAssetIdOrderByTimestampDesc(assetId);
    }
}
