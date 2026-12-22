# Camera-Based Theft Detection for Jewelry Stores

Store cameras record thefts, but owners often watch the footage too late. This project moves the camera from recording to paying attention. It watches a **jewelry drawer**, recognizes a hand entering it and raises an alert when the seller is away or turned.

Location matters as much as movement. A hand over the counter is normal; a hand inside the drawer area at the wrong moment deserves attention.

## Project Facts

| Item | Details |
|---|---|
| Project type | Smart monitoring software |
| Field | Store security and motion analysis |
| Project status | Prototype tested on recorded video simulating a store |
| Techno Enjaz role | Technical support and assistance to the students during project development |
| Core technologies | Python, YOLO, YOLO Pose, OpenCV, Telegram Bot |
| Outputs | Zone setup, hand tracking, visual alert, Telegram message |

## The Problem

A small item can disappear in seconds, and one person cannot serve a customer while watching every drawer and screen. Ordinary motion detection cannot tell a working seller from a customer reaching in.

## Techno Enjaz's Role

The project was carried out academically by the students, with **technical assistance and support from Techno Enjaz during development**. It is shown among the office's work as an example of its support for store monitoring that analyzes a scene instead of only recording it.

## How the System Works

1. The user selects a surveillance video.
2. They draw a polygon around the drawer or display.
3. YOLO detects people and **YOLO Pose** finds body joints.
4. The system checks where the hand is relative to the area.
5. If movement continues past a threshold, the state becomes "possible theft".
6. A Telegram message arrives with the time and description.

![Drawing the drawer area over the camera image](/images/projects/body/jewelry-store-theft-detection-camera-1.webp "The user outlines the sensitive area before monitoring starts — Source: project documentation")

## Three Clear States

| State | Meaning | System response |
|---|---|---|
| Safe activity | No hand in the area | Normal monitoring |
| Hand detected | A hand entered the drawer area | Highlights the area and keeps analyzing |
| Possible theft | Movement continued while the seller was away or turned | Red bar and Telegram message |

![System in safe mode before a hand enters the drawer area](/images/projects/body/jewelry-store-theft-detection-camera-2.webp "A green bar means no suspicious movement was detected — Source: project documentation")

## What About Weapon Detection?

The project design includes an alert when a weapon appears, but the documented screens and results focus on hand movement and theft. The report gives no measured weapon-detection accuracy for this version.

## Documented Results

In recorded scenes, the system told normal activity from a hand entering the drawer and sent the Telegram alert. No false alarms appeared in the normal scenes the team tried, but the sample is limited and no accuracy rate was published.

## Limitations of the Current Version

- It was tested on recorded video, not a store's all-day live feed.
- Objects or camera angle can hide hands and joints.
- "Possible theft" is **a prompt for review, not an accusation**. People should be told about cameras, and privacy rules must be followed.

## Possible Future Development

The system needs live tests from several angles, measured false and missed alarms, and a separate evaluation of weapon detection.

To go deeper, read [the YOLO object detection guide](/en/articles/yolo-object-detection-guide).

## Planning a Similar System?

If you are planning a smart monitoring system for your store in Saudi Arabia, the Gulf or Syria, the **Techno Enjaz office** can help you define the requirements and build a prototype you can test. Send us your idea and we will discuss scope and next steps.
