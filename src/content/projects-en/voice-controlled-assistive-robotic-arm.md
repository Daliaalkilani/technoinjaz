# Assistive Robotic Hand with Voice and App Control

Holding a cup or opening a box takes no thought, until a weak hand makes help necessary. This project offers **a five-finger robotic hand that responds to voice or a phone app**.

The prototype is intended to help people with limited upper-limb movement. It is a research stage before any device for daily use.

## Project Facts

| Item | Details |
|---|---|
| Project type | Assistive robotic prototype |
| Field | Assistive robotics and voice control |
| Project status | Working physical prototype |
| Techno Enjaz role | Technical support and assistance to the students during project development |
| Core technologies | Arduino Nano, HC-05, MG995 servos, BMS, XL4015 converter, mobile app |
| Outputs | Voice control, individual finger control, quick gestures |

## The Problem

Advanced robotic hands are expensive, and some muscle-controlled systems need special sensors and training. Voice may be easier for someone who cannot use small buttons.

## Techno Enjaz's Role

The project was carried out academically by the students, with **technical assistance and support from Techno Enjaz during development**. It is shown among the office's work as an example of its support for robotic prototypes that combine mechanics, electronics and phone apps.

## From Command to Movement

1. The user speaks a command or moves a slider in the app.
2. The app turns it into a code and sends it through the **HC-05**.
3. The Arduino Nano checks the command and sets servo angles.
4. **MG995** servos open or close the fingers.
5. The hand holds and waits for the next command.

![Phone app controlling robotic fingers and voice commands](/images/projects/body/voice-controlled-assistive-robotic-arm-1.webp "A slider for each finger and a voice command button — Source: project documentation")

## Manual or Voice Control?

| Method | When it helps |
|---|---|
| Voice | When using a screen is hard |
| App sliders | To set each finger's angle precisely |
| Quick gestures | To open or close the whole hand |

## Why Power Matters

Several servos can draw high current when they start, dropping the voltage and restarting the controller. The project therefore uses lithium batteries with a **BMS** protection circuit and an XL4015 converter to steady the voltage, with a common ground.

## Documented Results

The prototype responded to wireless commands and moved its fingers. The report gives no grip strength, voice recognition rate or trial with users who have disabilities.

## Limitations of the Current Version

- Fingers have no sensors to tell how hard they press.
- Noise and accent can affect voice commands.
- Daily use needs a suitable mount and safety tests.

## Possible Future Development

Pressure sensors, EMG muscle control, a lighter body and an easy-to-reach stop button could follow.

To go deeper, read [the Arduino and ESP32 comparison](/en/articles/arduino-vs-esp32).

## Planning a Similar System?

To build a robotic arm or hand for your organisation or academic project, contact the **Techno Enjaz office**. We discuss the need first and then propose clear stages, whether you are in Syria, Saudi Arabia or the Gulf.
