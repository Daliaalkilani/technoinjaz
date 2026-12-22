# HerSafe: Women's SOS App with Location and Video

In danger, a woman may have no time to open her phone and type an address. **HerSafe** cuts these steps: a large SOS button, or **three presses of the volume key** without opening the app, starts sending location and recording video.

It is an academic support project and does not replace calling your country's emergency number.

## Project Facts

| Item | Details |
|---|---|
| Project type | Emergency app with web dashboard |
| Field | Personal safety and mobile apps |
| Project status | Implemented Android app with functional testing |
| Techno Enjaz role | Technical support and assistance to the students during project development |
| Core technologies | Android, GPS, Google Maps, SQLite, Cloudflare, Telegram Bot API |
| Outputs | SOS button, volume-key trigger, video recording, location sharing, dashboard |

## The Problem

Many apps only share location after several steps. Stress and fear make simple steps harder, and location alone may not show what is happening.

## Techno Enjaz's Role

The project was carried out academically by the students, with **technical assistance and support from Techno Enjaz during development**. It is shown among the office's work as an example of its support for emergency apps that need few steps and a quick response.

## What Happens During an SOS

1. The user presses SOS or the volume key three times.
2. A countdown helps prevent accidental alerts.
3. The app finds the location by GPS.
4. Video recording begins in two-minute clips.
5. A **Telegram bot** sends the location and clip to the chosen contact.
6. The case is saved and appears in the dashboard.

![HerSafe welcome screen](/images/projects/body/hersafe-women-safety-sos-app-1.webp "Short introduction screens before account setup — Source: project documentation")

## Home Screen Functions

| Function | Purpose |
|---|---|
| Hotline | Quick access to a help number |
| Camera | Starts recording |
| Family | Manages trusted contacts |
| Safe trip | Follows the route until arrival |

## Privacy Is Part of Safety

Location and video are among the most sensitive data. Before public use, the service must define **who can see them, how long they are kept and how the user deletes them**. Clear consent is needed before using camera and location.

## Documented Results

The team reported that the SOS button, volume key, countdown, video recording, Telegram delivery and synchronization worked in functional tests. The project gives no delivery-time measurement or wide field trial.

## Limitations of the Current Version

- Sending video and location needs the internet.
- Some Android phones may restrict background activity.
- The app does not guarantee a police or ambulance response.
- It is not available for iOS in this version.

## Possible Future Development

Priorities include SMS fallback when offline, stronger video encryption, an iOS version and field tests with specialist organizations.

To go deeper, read [the mobile app cost guide](/en/articles/mobile-app-cost-saudi).

## Planning a Similar System?

If you are planning a safety or emergency app in Saudi Arabia, the Gulf or Syria, the **Techno Enjaz office** can help you define the requirements and build a prototype you can test. Send us your idea and we will discuss scope and next steps.
