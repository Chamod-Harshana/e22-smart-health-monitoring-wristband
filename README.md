# Smart Health Monitoring & Safety Wristband for Elderly People

**An IoT-based wearable system for elderly health monitoring, fall detection, GPS tracking and emergency alerts.**

\<p align="center">   \<img src="website/images/project-banner.png" alt="Smart Health Monitoring Wristband" width="800"> \</p>

\<p align="center">   \<b>University of Peradeniya | Faculty of Engineering | Department of Computer Engineering\</b> \</p>

---

## 1. Introduction

The **Smart Health Monitoring & Safety Wristband for Elderly People** is a wearable technology project that aims to improve the safety, health monitoring and independence of elderly individuals.

The proposed system combines wearable sensors, an embedded microcontroller, a mobile application and cloud services to monitor vital signs, detect falls, track locations and notify caregivers during emergencies.

The system is designed to provide an affordable and user-friendly solution that helps caregivers remotely monitor elderly individuals and respond quickly to emergency situations.

## 2. Problem Statement

Elderly individuals, particularly those living alone, face several health and safety challenges. Existing emergency devices may require manual interaction, while commercial smartwatches can be expensive and complex for elderly users.

This project aims to address the need for an affordable system that can:

- Monitor vital signs remotely.
- Automatically detect falls.
- Track the wearer's location.
- Notify caregivers during emergencies.
- Provide a simple interface for elderly users and caregivers.

## 3. Project Objectives

- Develop a wearable device to monitor heart rate, blood pressure estimates and other vital signs.
- Implement automatic fall detection using motion sensors.
- Implement GPS-based location tracking and geofencing.
- Develop a mobile application for real-time health monitoring.
- Implement SOS functionality and emergency notifications.
- Evaluate the accuracy, reliability, battery life and usability of the prototype.

## 4. Key Features

| Feature                 | Description                                                      |
| ----------------------- | ---------------------------------------------------------------- |
| Health Monitoring       | Monitor heart rate, SpO2 and estimated blood pressure.           |
| Fall Detection          | Detect potential falls using accelerometer and gyroscope data.   |
| GPS Tracking            | Monitor the wearer's location.                                   |
| Geofencing              | Notify caregivers when the wearer leaves a predefined safe zone. |
| SOS Emergency Button    | Allow the wearer to manually request assistance.                 |
| Caregiver Notifications | Send emergency alerts with relevant information.                 |
| Health History          | Store and display historical health readings.                    |
| Battery Monitoring      | Notify caregivers when battery levels are low.                   |

## 5. Proposed System Architecture

The system consists of three main components.

### 5.1 Wearable Device

The wearable device will collect sensor readings and process motion data to identify possible falls.

Proposed components include:

- ESP32 / nRF52 microcontroller
- MAX30102 / MAX86150 PPG sensor
- MPU6050 / LSM6DS3 motion sensor
- NEO-6M GPS module
- SOS button
- Rechargeable battery

### 5.2 Mobile Application

The mobile application will communicate with the wristband, display health information and provide caregivers with monitoring and alert-management features.

### 5.3 Cloud Backend

The cloud backend will support authentication, health-record storage, location data and emergency notifications.

### System Workflow

1. Wearable sensors collect health and motion data.
2. The microcontroller processes motion information.
3. Data is transmitted to the mobile application through Bluetooth Low Energy (BLE).
4. The application evaluates health readings and safe-zone conditions.
5. Emergency notifications are sent to registered caregivers when required.

## 6. Proposed Technologies

| Component          | Proposed Technologies    |
| ------------------ | ------------------------ |
| Microcontroller    | ESP32 / nRF52            |
| Health Sensors     | MAX30102 / MAX86150      |
| Motion Sensors     | MPU6050 / LSM6DS3        |
| GPS                | NEO-6M                   |
| Firmware           | Arduino IDE / PlatformIO |
| Mobile Application | Flutter / React Native   |
| Backend            | Firebase / Node.js       |
| Database           | Firestore / MongoDB      |
| Communication      | BLE, Wi-Fi, HTTPS        |
| Maps               | Google Maps API          |
| Development Tools  | VS Code, Git, GitHub     |

*Final technology selections will be confirmed during system design.*

## 7. Repository Structure

```text
e22-smart-health-monitoring-wristband/
│
├── README.md
│
├── docs/
│   ├── project-proposal.pdf
│   ├── reports/
│   └── diagrams/
│
├── hardware/
│   ├── circuit-diagrams/
│   └── pcb-design/
│
├── firmware/
│   ├── src/
│   └── tests/
│
├── mobile-app/
│
├── backend/
│
└── website/
    ├── index.html
    ├── style.css
    ├── script.js
    └── images/
```

## 8. Project Team

**Department of Computer Engineering**
Faculty of Engineering
University of Peradeniya, Sri Lanka

| Member     | Name              |
| ---------- | ----------------- |
| E/22/121   | Amani Gunathilaka |
| E/22/138   | Chamod Harshsna   |
| E/22/084   | Pasindu Madhawa   |
| E/22/354   | Dilan Sandeepa    |

## 9. Project Timeline

| Period      | Planned Activities                           |
| ----------- | -------------------------------------------- |
| Weeks 1–2   | Requirements gathering and literature review |
| Weeks 3–4   | System architecture and design               |
| Weeks 5–8   | Hardware prototype and firmware              |
| Weeks 9–12  | Mobile application development               |
| Weeks 13–15 | Fall detection, SOS and geofencing           |
| Weeks 16–18 | Integration and testing                      |
| Weeks 19–20 | Optimisation and final documentation         |

## 10. Project Status

**Current Stage: Proposal / Initial Development**

The project is currently at the proposal stage. Hardware prototyping, firmware development, mobile application implementation and system integration are planned as subsequent activities.

## 11. Expected Outcomes

- A functional wearable health-monitoring prototype.
- A mobile application for elderly users and caregivers.
- Automatic fall detection and emergency alert functionality.
- Location monitoring and geofencing.
- Project testing and evaluation documentation.

## 12. Ethical Considerations

The system is intended as a health and safety monitoring aid, not a replacement for professional medical diagnosis or treatment.

User consent, data privacy, secure communication and authorised access to personal health and location information will be considered throughout development.

---

**Project:** Smart Health Monitoring & Safety Wristband for Elderly People
**Institution:** University of Peradeniya
**Department:** Computer Engineering
**Course:** CO3060 – Computer Systems Design Project



