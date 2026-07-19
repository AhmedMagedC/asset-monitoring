CREATE TABLE assets (
                        id BIGINT AUTO_INCREMENT PRIMARY KEY,
                        name VARCHAR(255) NOT NULL,
                        type VARCHAR(255) NOT NULL,
                        status VARCHAR(255) NOT NULL
);

CREATE TABLE sensor_readings (
                                 id BIGINT AUTO_INCREMENT PRIMARY KEY,
                                 asset_id BIGINT NOT NULL,
                                 temperature DOUBLE,
                                 pressure DOUBLE,
                                 timestamp TIMESTAMP NOT NULL,
                                 CONSTRAINT fk_sensor_reading_asset
                                     FOREIGN KEY (asset_id) REFERENCES assets(id)
);