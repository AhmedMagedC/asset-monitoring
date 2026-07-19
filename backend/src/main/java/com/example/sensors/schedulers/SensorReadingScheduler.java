package com.example.sensors.schedulers;


import com.example.sensors.enums.AssetStatus;
import com.example.sensors.models.Asset;
import com.example.sensors.models.SensorReading;
import com.example.sensors.repositories.AssetRepository;
import com.example.sensors.repositories.SensorReadingRepository;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Random;

@Component
public class SensorReadingScheduler {

    private final AssetRepository assetRepository;
    private final SensorReadingRepository sensorReadingRepository;
    private final Random random = new Random();

    private static final AssetStatus[] STATUSES = AssetStatus.values();

    public SensorReadingScheduler(AssetRepository assetRepository,
                                  SensorReadingRepository sensorReadingRepository) {
        this.assetRepository = assetRepository;
        this.sensorReadingRepository = sensorReadingRepository;
    }

    @Scheduled(fixedRate = 5000)
    public void generateReadings() {
        List<Asset> assets = assetRepository.findAll();

        for (Asset asset : assets) {
            double temperature = 20 + random.nextDouble() * 80;   // 20.0 – 100.0
            double pressure = 1 + random.nextDouble() * 9;         // 1.0 – 10.0
            AssetStatus newStatus = STATUSES[random.nextInt(STATUSES.length)];

            asset.setStatus(newStatus);
            assetRepository.save(asset);

            SensorReading reading = new SensorReading(
                    asset.getId(),
                    temperature,
                    pressure,
                    LocalDateTime.now()
            );
            sensorReadingRepository.save(reading);
        }
    }
}