<!--
FILE: 02-article.md
PURPOSE: Published article content
VERIFICATION DATE: 2026-12-11
-->

SEO Title: Arduino vs ESP32: Key Differences and Which Board to Choose

Meta Description: A practical Arduino Uno vs ESP32 comparison: CPU, memory, voltage, Wi-Fi, Bluetooth and power, plus when to choose each board, with real project examples.

Suggested Slug: arduino-vs-esp32


# Arduino vs ESP32: Key Differences and Which Board to Choose

One of the questions students ask us most before starting an electronics project is: should I use an Arduino Uno or an ESP32? Both boards are cheap and popular, and both can be programmed from the same Arduino IDE, but they differ in power, voltage and connectivity. In this article we compare them using figures from the official datasheets, then suggest when to pick each one, with examples from projects we built.

## What is the Arduino Uno?

The Arduino Uno R3 is a development board built on the ATmega328P microcontroller running at 16 MHz, with an ATmega16U2 chip handling USB. It has 32 KB of program memory (flash), 2 KB of SRAM and 1 KB of EEPROM. It uses 5 V logic and has 14 digital pins, 6 of which support PWM, plus 6 analog inputs, and it can be powered with 7 to 12 V through the VIN pin.

The Uno's strength is its simplicity: plenty of libraries, a large community, and most common sensors and modules are designed to work with it directly at 5 V. But it has no Wi-Fi and no Bluetooth, so for wireless links you add an external module such as the HC-05.

![Screenshot from the official Arduino UNO R3 documentation, showing the board and its pin layout](/images/articles/body/arduino-vs-esp32-1.avif "The Arduino UNO R3 board as shown in the official documentation — Source: Arduino Docs")

## What is the ESP32?

The ESP32 is a chip from Espressif with a single- or dual-core Xtensa LX6 processor running at up to 240 MHz and 520 KB of SRAM. Most importantly, it has built-in 802.11 b/g/n Wi-Fi and Bluetooth 4.2 with Bluetooth Low Energy. It runs on 2.3 to 3.6 V (3.3 V recommended) and offers up to 34 GPIO pins, a 12-bit analog-to-digital converter with up to 18 channels, two digital-to-analog converters and 10 touch sensors. In deep sleep, the chip's consumption drops to about 10 µA.

![Screenshot from the official Espressif website, showing the ESP32 chip and its development board](/images/articles/body/arduino-vs-esp32-2.avif "The ESP32 family from Espressif with built-in Wi-Fi and Bluetooth — Source: Espressif")

## Comparison table

| Item | Arduino Uno R3 | ESP32 |
| --- | --- | --- |
| Processor | ATmega328P at 16 MHz | Single- or dual-core Xtensa LX6 up to 240 MHz |
| SRAM | 2 KB | 520 KB |
| Logic voltage | 5 V | 3.3 V |
| Wi-Fi | None | Built in, 802.11 b/g/n |
| Bluetooth | None | Built in, 4.2 and BLE |
| Analog inputs | 6 | Up to 18 channels, 12-bit |
| Deep sleep | Not designed for it | About 10 µA for the chip |

## When to choose the Arduino Uno

- When the project is local and needs no internet, such as driving motors or reading sensors and showing values on a display.
- When most of your parts run at 5 V and you want direct wiring without level shifters.
- When you are a beginner and want the largest number of examples and tutorials.
- When short-range control is enough, since an HC-05 module adds Bluetooth easily.

Example: in our [indoor delivery robot](/en/projects/short-range-delivery-robot) we used an Arduino Uno with an HC-05 module for phone control and an HC-SR04 sensor to stop the motors when an obstacle appears. In our [water level monitoring project](/en/projects/ultrasonic-water-level-monitoring-project) we used an Arduino Nano, from the same family, with an ultrasonic sensor, an LCD and an Android app over Bluetooth.

## When to choose the ESP32

- When the project needs Wi-Fi to send data to a server or a web dashboard.
- When you need Bluetooth Low Energy to talk to a phone with minimal power use.
- When the program is heavy or needs more than 2 KB of memory.
- When the device runs on a battery and you want to use deep sleep.

Keep in mind that the ESP32 uses 3.3 V logic, so some sensors designed for 5 V need a level shifter.

## What about the ESP8266?

In some of our projects we used the NodeMCU ESP8266, an older and cheaper board from the same company with Wi-Fi but no Bluetooth. In our [tech support chatbot robot](/en/projects/tech-support-chatbot-robot) the ESP8266 connects to a local server over the network and moves the robot's arm, and in our [vehicle data analysis system](/en/projects/vehicle-data-analysis-system) it receives the entry decision and controls the barrier. If your project only needs Wi-Fi on a tight budget, an ESP8266 may be enough; if you need Bluetooth and more power, choose the ESP32.

## Common mistakes when choosing

- Choosing an ESP32 for a simple project that needs no connectivity, adding complexity for no benefit.
- Wiring a 5 V sensor straight to an ESP32 pin without checking the voltage.
- Relying on an Arduino Uno for a project that must send data to the internet, then adding many modules to make up for it.

## Conclusion

The Arduino Uno is an excellent choice for local projects and for learning, while the ESP32 fits best when a project needs Wi-Fi, Bluetooth, or more memory and speed. First work out what your project needs in connectivity, power and voltage, then pick the board.


If you are planning an electronics project and need help choosing parts, browse [our projects](/en/projects) or [contact us](/en/contact).

## References

- [Official Arduino UNO R3 datasheet (PDF)](https://docs.arduino.cc/resources/datasheets/A000066-datasheet.pdf)
- [Espressif ESP32 datasheet (PDF)](https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf)
