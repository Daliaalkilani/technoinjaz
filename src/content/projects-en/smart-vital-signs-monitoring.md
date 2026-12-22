# Smart Vital Signs Monitoring with Sensors and a Camera

Many homes have a blood pressure monitor, but its readings stay on the screen or in a notebook. This system gathers **pulse, oxygen, blood pressure and ECG** in one digital record, even when a device cannot send data.

The solution is simple and clever: a camera reads the monitor's screen the way a person would. **The project is an academic prototype and must not be used for diagnosis or treatment decisions.**

## Project Facts

| Item | Details |
|---|---|
| Project type | Hardware prototype with a web dashboard |
| Field | Digital health, IoT and computer vision |
| Project status | Working academic prototype, not a certified medical device |
| Techno Enjaz role | Technical support and assistance to the students during project development |
| Core technologies | NodeMCU ESP8266, MAX30100, relay, camera, Gemini Vision, FastAPI, SQLite |
| Outputs | Measurement, camera reading, history, charts, alerts, reports |

## The Problem

Changes are hard to follow when each reading sits in a separate device. Handwritten notes are forgotten or wrong, while a doctor needs values with their time and trend, not a single number.

## Techno Enjaz's Role

The project was carried out academically by the students, with **technical assistance and support from Techno Enjaz during development**. It is shown among the office's work as an example of its support for systems that connect sensors and cameras to monitoring dashboards.

## How Each Reading Is Collected

| Sign | Method |
|---|---|
| Pulse and SpO₂ | MAX30100 sensor on an ESP8266 |
| Blood pressure | A relay starts the monitor and a camera reads its screen |
| ECG | A camera captures the ECG paper and a vision model describes it |

![Vital signs monitoring unit with blood pressure cuff](/images/projects/body/smart-vital-signs-monitoring-1.webp "The assembled prototype with its blood pressure cuff — Source: project documentation")

## A Full Measurement Cycle

1. The user starts a measurement from the web dashboard.
2. The relay switches on the blood pressure monitor.
3. The system waits for the screen to settle, then photographs it.
4. Gemini Vision extracts the numbers.
5. Pulse and oxygen are added from the sensor.
6. The ECG image receives a preliminary label: normal, warning or danger.
7. Results are saved, and charts and alerts appear.

![Live blood pressure cycle with the camera reading the monitor](/images/projects/body/smart-vital-signs-monitoring-2.webp "The camera waits for the monitor to settle, then captures it for reading — Source: project documentation")

## The Dashboard

Built with FastAPI and SQLite, the dashboard shows the latest values, averages and time charts, and produces reports. This helps users notice a change worth raising with a doctor.

## Documented Results

The project links four measurement sources in one record and reads a commercial blood pressure monitor without altering its circuitry. The report includes no clinical comparison with reference devices on a group of patients.

## Limitations of the Current Version

- Camera readings can be wrong in poor light or glare, so the number must be checked.
- ECG labels from a general model are **not a medical diagnosis**.
- MAX30100 readings are affected by finger movement and position.
- The settings include simulated oxygen values for demonstrations, which must never be mixed with real measurements.

## Possible Future Development

The system first needs calibration against certified devices and testing under medical supervision. Phone alerts and sharing the record with a doctor, with patient consent, could follow.

To go deeper, read [the Internet of Things guide](/en/articles/internet-of-things-iot).

## Planning a Similar System?

To build a sensor-based monitoring system for your organisation or academic project, contact the **Techno Enjaz office**. We discuss the need first and then propose clear stages, whether you are in Syria, Saudi Arabia or the Gulf.
