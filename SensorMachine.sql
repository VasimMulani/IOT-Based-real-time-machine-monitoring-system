CREATE DATABASE SensorMachine;

USE SensorMachine;

CREATE TABLE Sensor_Data(
id INT AUTO_INCREMENT PRIMARY KEY,
temperature FLOAT NOT NULL,
vibration FLOAT NOT NULL,
humidity FLOAT NOT NULL,
status VARCHAR(20) NOT NULL,
timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO sensor_data 
(temperature, vibration, humidity, status)
VALUES
(36.5, 1.2, 45.0, 'Running'),
(42.1, 2.0, 60.5, 'Running'),
(82.5, 4.1, 55.2, 'Warning');

SELECT * FROM sensor_data
ORDER BY timestamp DESC


