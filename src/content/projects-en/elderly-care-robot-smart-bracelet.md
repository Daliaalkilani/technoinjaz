# Elderly Care Robot with a Smart Pulse and SOS Bracelet

An elderly person may need medicine or help and be unable to reach a phone. This project divides the task between two devices: **a robot that moves toward them carrying medicine and water, and a wrist bracelet that monitors pulse and calls for help**.

It is an academic assistive prototype, not a medical device, and does not replace a carer.

## Project Facts

| Item | Details |
|---|---|
| Project type | Service robot with a wearable device |
| Field | Home care, robotics and IoT |
| Project status | Implemented academic prototype with a mechanical study |
| Techno Enjaz role | Technical support and assistance to the students during project development |
| Core technologies | Raspberry Pi 4, Arduino Uno, ESP8266, OpenCV, HC-05, L293D, Telegram Bot |
| Outputs | Face tracking, medicine carrying, manual control, pulse reading, SOS |

## The Problem

Families cannot stay beside an elderly relative all day. Medicine may be forgotten and help delayed. A phone alone is not enough if it falls out of reach or its alert goes unheard.

## Techno Enjaz's Role

The project was carried out academically by the students, with **technical assistance and support from Techno Enjaz during development**. It is shown among the office's work as an example of its support for service robots and wearable devices.

## What the Robot Does

1. The camera detects a face and compares it with registered faces.
2. The Raspberry Pi calculates where the face is relative to the image center.
3. It sends a movement command to the Arduino over a serial link.
4. An L293D drives two motors while distance sensors detect obstacles.
5. A carer can take manual control over Bluetooth.

The robot's body has an open front compartment for medicine or water.

![Robot movement and speed controls in the app](/images/projects/body/elderly-care-robot-smart-bracelet-1.webp "The app controls direction and speed and adjusts the camera — Source: project documentation")

## The Smart Bracelet

| Part | Role |
|---|---|
| ESP8266 | Processes readings and connects over Wi-Fi |
| Pulse sensor | Measures heart rate |
| Vibration motor | Alerts users who may not hear a sound |
| SOS button | Calls for help manually |
| 300 mAh battery | Powers the bracelet |

The bracelet sends a Telegram message to registered contacts when the button is pressed or the pulse passes set limits.

## Structural Study

The body uses 2.4 mm acrylic and was analyzed in Autodesk Inventor. The highest stress was about **6.23 MPa** in the lower cover and the largest displacement about **0.90 mm**, within acceptable limits in simulation.

![Von Mises stress simulation of the robot body](/images/projects/body/elderly-care-robot-smart-bracelet-2.webp "Load simulation on the robot body in Autodesk Inventor — Source: project documentation")

## Documented Results

The project demonstrated face tracking, movement and alerts, with mechanical simulation of the main parts. The report includes no long trial with elderly people at home.

## Limitations of the Current Version

- Pulse readings can be affected by hand movement and bracelet position.
- Telegram alerts need the internet and do not guarantee an ambulance.
- The base cannot easily cross stairs or high thresholds.

## Possible Future Development

The project needs safety trials with real users, better home navigation and a backup way to communicate if the internet fails.

## Planning a Similar System?

If you are planning a service robot or wearable device in Saudi Arabia, the Gulf or Syria, the **Techno Enjaz office** can help you define the requirements and build a prototype you can test. Send us your idea and we will discuss scope and next steps.
