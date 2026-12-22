# Camera-Based Fire and Smoke Detection with YOLO

In a high warehouse or open yard, smoke takes time to reach a ceiling sensor, while a camera may see it sooner. This project uses a **YOLO model to detect fire and smoke** in a camera feed or video file, then shows a warning and sounds an alarm.

It is a supporting layer of monitoring. **It does not replace certified fire alarms or civil defense procedures.**

## Project Facts

| Item | Details |
|---|---|
| Project type | Computer vision alarm software |
| Field | Safety and smart monitoring |
| Project status | Trained and tested prototype |
| Techno Enjaz role | Technical support and assistance to the students during project development |
| Core technologies | Python, Ultralytics YOLO, OpenCV, graphical interface |
| Outputs | Live detection, visual and audible alert, camera and video input |

## The Problem

Traditional sensors depend on heat or smoke reaching them, which can take time in large spaces. Cameras without analysis leave detection to someone who happens to be watching the screen.

## Techno Enjaz's Role

The project was carried out academically by the students, with **technical assistance and support from Techno Enjaz during development**. It is shown among the office's work as an example of its support for monitoring systems that analyze images and alert in real time.

## How the System Works

1. The user chooses what to monitor: fire, smoke or both.
2. They select a source: live camera or video file.
3. YOLO analyzes each frame and draws a box around a suspected area.
4. The screen shows **SAFE** or **DANGER DETECTED**.
5. An audible alarm starts when danger is found.

![Setup window for choosing fire or smoke alarms](/images/projects/body/fire-smoke-detection-yolo-1.webp "The user decides what triggers the alarm: fire, smoke or both — Source: project documentation")

## What the Test Results Say

| Measure | Value |
|---|---|
| mAP@0.5, both classes | 0.583 |
| Fire | 0.666 |
| Smoke | 0.501 |
| Best F1 | 0.56 at a confidence threshold of 0.272 |
| Share of fires detected | About 67% |

The model therefore missed about **one third of fire cases** in testing. Smoke was harder because the data held 1,575 fire examples but only 571 of smoke, and because smoke is transparent, changes shape and can resemble cloud or dust.

## Why Show These Numbers?

One successful image is not enough to judge a safety system. The missed cases show what is needed before real use: more data, on-site trials and sensors working alongside the camera.

## Limitations of the Current Version

- The model's sensitivity is too low to rely on by itself.
- Lighting, camera angle and flame-like objects affect results.
- It does not contact emergency services or send phone alerts.

## Possible Future Development

The first priority is balancing the smoke data and adding indoor scenes, followed by combining heat and smoke sensors and alerting the people in charge. The [YOLO object detection guide](/en/articles/yolo-object-detection-guide) explains how this family of models works.

## Planning a Similar System?

Do you need a computer vision monitoring system? The **Techno Enjaz office** works from Syria with clients and students in Saudi Arabia and the Gulf, and can review your idea and suggest a realistic scope. Get in touch to discuss the requirements.
