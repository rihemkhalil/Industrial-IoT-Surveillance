# Industrial Surveillance Robot

A robotic surveillance system for industrial environments, based on an embedded STM32 + ESP32 architecture.

## Description
This project demonstrates a **surveillance robot** designed to monitor industrial facilities and collect real-time sensor data and video.

- **STM32**: collects and processes data from sensors (temperature, gas, video).  
- **ESP32**: manages Wi-Fi communication to transmit measurements and video to a remote dashboard.  
- **Dashboard**: displays real-time sensor data and camera feed for monitoring.  
- Data is transmitted via a serial link between STM32 and ESP32.  
- Operates without requiring a direct Internet connection.

## Objective
Showcase an embedded IoT surveillance robot capable of real-time monitoring, live video streaming, and wireless data transmission in industrial settings.

## Technologies Used
- STM32 microcontroller  
- ESP32 Wi-Fi module  
- Sensors: temperature, gas, video  
- Communication: UART serial, Wi-Fi  
- Dashboard: real-time visualization of sensor data and camera feed

## Note
The source code of the robot is **not included** in this repository. This README focuses on describing the robot’s architecture and functionalities.
