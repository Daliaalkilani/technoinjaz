# Smart Robotic Arm that Sorts Products by Color

This prototype sorts products **by color without manual handling**. A product moves along a conveyor under a phone camera on a stand. A Python program identifies its color and sends the result to an **Arduino Mega**, and the robotic arm then picks up the item and places it in the box for that color.

The system was tested with red and blue cubes and sorted them repeatedly, with an error rate the report describes as limited. Most errors came from changing light and reflections on the cubes.

## Project Facts

| Item | Details |
|---|---|
| Project type | Small-scale automated sorting line prototype |
| Field | Industrial automation, robotics, image processing |
| Project status | Working physical prototype, tested with red and blue cubes |
| Techno Enjaz role | Technical support and assistance to the students during project development |
| Core technologies | Python, OpenCV, HSV color model, Arduino Mega, servo motors, DC motor, IR sensor, Bluetooth link |
| Outputs | Color recognition, automated pick-up, placement into separate boxes |

## The Problem

Manual sorting is slow, varies from one worker to another, and costs more as volume grows. The problem is clearest in packing, warehouses and small production lines, where color is sometimes the fastest way to tell products apart.

## Techno Enjaz's Role

The project was carried out academically by the students, with **technical assistance and support from Techno Enjaz during development**. It is shown among the office's work as an example of its support for projects that combine computer vision with robotic arms and conveyor control.

## How the Sorting Arm Works

1. The program opens the camera and sets a target point above the conveyor.
2. It captures the current frame and converts it from RGB to **HSV**.
3. It reads the item's color at the target point and compares it with the required colors.
4. If there is a match, it sends the color to the Arduino over Bluetooth.
5. Servo motors move the arm to pick up the item and carry it to its box.
6. The system returns to the next item.

![Red cube recognized on the conveyor belt with the word red on screen](/images/projects/body/smart-sorting-robotic-arm-1.webp "The phone camera watches the conveyor and the program identifies the cube's color at the target point — Source: project documentation")

### Why HSV Instead of RGB?

HSV separates hue from brightness. Red or blue is therefore recognized more consistently when the light changes, which is a known weakness of comparing raw RGB values.

## Prototype Components

| Component | Role |
|---|---|
| Multi-joint arm | Picks and moves items with servo motors |
| Conveyor and DC motor | Carries items past the camera and arm |
| Phone camera on a stand | Films items from above |
| Infrared sensor | Detects an arriving item |
| Four boxes | Receive the sorted items |
| Arduino Mega | Coordinates the conveyor and arm |

![Robotic arm placing the red cube in its assigned box](/images/projects/body/smart-sorting-robotic-arm-2.webp "After picking up the cube, the arm moves it to the box that matches its color — Source: project documentation")

## Documented Results

- The system recognized red and blue and displayed the color name on screen.
- The arm picked up the cubes and placed them in the correct boxes in repeated trials.
- The time between image capture and movement was suitable and did not hold up sorting, according to the report.

The report gives no numerical accuracy or items-per-minute figure, so these results show that the prototype works rather than how it would perform at scale.

## Limitations of the Current Version

- Sorting relies on color only, not shape, size or symbols.
- Lighting and reflections affect recognition.
- Heavier products would need stronger motors and stiffer parts.

## Possible Future Development

The project proposes force and touch sensors, a camera less affected by light, neural-network product recognition, and testing in a real industrial setting.

## Planning a Similar System?

Do you need an automated sorting line or robotic arm? The **Techno Enjaz office** works from Syria with clients and students in Saudi Arabia and the Gulf, and can review your idea and suggest a realistic scope. Get in touch to discuss the requirements.
