# Five-Color Sorting Machine with Arduino Nano and OpenCV

Not every sorting machine needs a robotic arm and a long conveyor. This one uses **gravity**: an item drops in front of a camera, then a tilting chute turns and guides it to the right bin.

The prototype recognizes red, green, blue, yellow and orange. When it cannot identify a color, it marks the item unknown instead of guessing.

## Project Facts

| Item | Details |
|---|---|
| Project type | Educational sorting machine |
| Field | Automation and image processing |
| Project status | Working physical prototype that sorts five colors |
| Techno Enjaz role | Technical support and assistance to the students during project development |
| Core technologies | Arduino Nano, Python, OpenCV, HSV, SG90 and MG995 servos, IR sensor, LCD |
| Outputs | Five-color sorting, counter, monitoring interface, stop and reset |

## The Problem

Sorting small items by hand is repetitive and prone to mistakes. A simple color sensor needs a fixed distance, while a camera shows users what the machine sees and lets them adjust color limits in software.

## Techno Enjaz's Role

The project was carried out academically by the students, with **technical assistance and support from Techno Enjaz during development**. It is shown among the office's work as an example of its support for small sorting machines and automation teaching aids.

## The Sorting Cycle

1. An IR sensor detects an item.
2. An **SG90** servo moves it to the camera position.
3. OpenCV converts the image to HSV and compares the color with set ranges.
4. Python sends the result to the Arduino Nano over the serial port.
5. An **MG995** servo turns the chute toward the right bin.
6. The item is released and the LCD counter increases.

![Monitoring interface reading a red item](/images/projects/body/five-color-sorting-machine-arduino-nano-1.webp "The interface shows the live image, connection status and detected color — Source: project documentation")

## Control and Monitoring

The interface shows the camera image, connection status and detected color. The machine itself has a stop button, a counter reset and a display with the number of items of each color.

![LCD showing the count of sorted items by color](/images/projects/body/five-color-sorting-machine-arduino-nano-2.webp "A counter for each color on the machine's display — Source: project documentation")

## How It Differs from the Sorting Arm

| Tilting-chute machine | [Robotic sorting arm](/en/projects/smart-sorting-robotic-arm) |
|---|---|
| Uses the item's fall | Picks up and carries the item |
| Two servo motors | Multi-joint arm and conveyor |
| Suits small, similar items | More flexible in pick-up position |
| Five colors in this version | Two colors in documented trials |

## Solving Start-Up Problems

The system did not work when everything was first connected. The team tested each motor, sensor and display with its own program, then combined them step by step. This is a practical method for any Arduino project because it quickly reveals the faulty part.

## Limitations of the Current Version

- Light and shadows affect recognition, especially between red and orange.
- The machine needs a computer for image processing.
- The report publishes no accuracy rate or items-per-minute figure.

## Possible Future Development

More colors and shapes, fixed lighting inside the machine and built-in processing without a computer could follow.

To go deeper, read [Arduino project ideas for beginners](/en/articles/arduino-projects-for-beginners).

## Planning a Similar System?

If you are planning a sorting machine or automation teaching kit in Saudi Arabia, the Gulf or Syria, the **Techno Enjaz office** can help you define the requirements and build a prototype you can test. Send us your idea and we will discuss scope and next steps.
