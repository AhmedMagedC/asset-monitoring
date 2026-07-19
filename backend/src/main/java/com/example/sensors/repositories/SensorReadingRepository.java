package com.example.sensors.repositories;

import com.example.sensors.models.SensorReading;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface SensorReadingRepository extends JpaRepository<SensorReading, Long> {

    Optional<SensorReading> findFirstByAssetIdOrderByTimestampDesc(Long assetId);
}
