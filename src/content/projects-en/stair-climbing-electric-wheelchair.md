# Stair-Climbing Electric Wheelchair with Toothed Tracks

Three steps in front of a door can stop someone from entering alone. This project tackles the barrier with **an electric wheelchair prototype that climbs and descends stairs on toothed rubber tracks**, while the seat adjusts its angle to maintain a sitting position.

The prototype is small and was not tested with a person's weight. Its result matters because it demonstrates the mechanical principle and seat leveling.

## Project Facts

| Item | Details |
|---|---|
| Project type | Small-scale mechatronics prototype |
| Field | Assistive technology and mechanical design |
| Project status | Working prototype tested on flat ground and a scaled staircase |
| Techno Enjaz role | Technical support and assistance to the students during project development |
| Core technologies | CATIA, PLA+ printing, Arduino Uno, HC-05, tilt sensor, linear actuator, distance sensors, BMS |
| Outputs | Climbing and descent, seat leveling, obstacle detection, phone control |

## The Problem

Not every building has ramps or lifts, and wheelchair users may need one or more people to help them past stairs. Risk rises when weight shifts or the seat angle changes suddenly.

## Techno Enjaz's Role

The project was carried out academically by the students, with **technical assistance and support from Techno Enjaz during development**. It is shown among the office's work as an example of its support for mechatronic prototypes that run from CAD design to practical testing.

## How the Chair Climbs

1. It approaches backward, with the user's back toward the stairs.
2. The toothed track grips the first step.
3. The track spans two or more steps and spreads contact.
4. A tilt sensor measures the seat angle.
5. A **linear actuator** moves the seat to correct the tilt.

On descent the user faces the stairs, and helper pulleys soften the change from flat ground to the first step.

![Lower part of the chair with toothed rubber tracks and pulleys](/images/projects/body/stair-climbing-electric-wheelchair-1.webp "The toothed tracks touch more than one step to steady movement — Source: project documentation")

## Prototype Specifications

| Specification | Value |
|---|---|
| Dimensions | 511 × 305 × 416 mm |
| Weight | 5 kg |
| Maximum load | 2 kg |
| Maximum speed | 7.9 cm per second |
| Test stair angle | 30° |
| Control | Phone over Bluetooth |

## From CATIA to Prototype

The team designed parts in CATIA, then made them with 3D printing, turning and casting. Two Arduino boards handle sensors and movement, a BMS protects the lithium batteries and distance sensors detect obstacles.

![Phone app for chair movement and seat balance](/images/projects/body/stair-climbing-electric-wheelchair-2.webp "The app controls direction and shows the tilt angle — Source: project documentation")

## Documented Results

The prototype moved forward, backward and turned on flat ground, and climbed and descended a scaled wooden staircase. The team noticed a slight delay in some commands and sensor readings.

## Limitations of the Current Version

- A 2 kg load means the prototype **cannot carry a person**.
- A full-size chair needs new calculations for torque, brakes and center of gravity.
- Power loss, track slip and wet stairs must be tested before any human trial.

## Possible Future Development

The project proposes wheels for flat ground, shock absorbers, more precise sensors and an SOS button with GPS.

## Planning a Similar System?

Do you need a mechatronic prototype or assistive device? The **Techno Enjaz office** works from Syria with clients and students in Saudi Arabia and the Gulf, and can review your idea and suggest a realistic scope. Get in touch to discuss the requirements.
