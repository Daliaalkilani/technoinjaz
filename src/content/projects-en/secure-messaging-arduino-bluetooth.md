# Encrypted Messaging System with Arduino and Bluetooth

This system carries **encrypted messages between an Android phone and a computer** without the internet. The user writes a message in the app and picks a cipher. It travels through an HC-05 Bluetooth module to an Arduino Uno, then on to the desktop program.

The project does more than run encryption. It measures the price: how long 100 characters take to encrypt, and how many bytes that costs on a microcontroller with only 2 KB of memory.

## Project Facts

| Item | Details |
|---|---|
| Project type | Experimental messaging system with hardware and two apps |
| Field | Cryptography, embedded systems, wireless communication |
| Project status | Working prototype with ciphers measured on the Arduino board |
| Techno Enjaz role | Technical support and assistance to the students during project development |
| Core technologies | Arduino Uno, HC-05, Android (Java), Python, PySerial, C++ |
| Outputs | Phone app, desktop app, encryption unit, performance comparison |

## The Problem

Many small devices send data wirelessly in plain text, so anyone who captures the signal can read it. Limited microcontrollers, however, cannot carry every algorithm. The project looks for a balance between protection, speed and available memory.

## Techno Enjaz's Role

The project was carried out academically by the students, with **technical assistance and support from Techno Enjaz during development**. It is shown among the office's work as an example of its support for projects that link phone and desktop apps to microcontrollers and explain security in practice.

## A Message's Journey

1. The user writes a message in the Android app and sets the cipher and key.
2. The data reaches the HC-05 over Bluetooth.
3. The Arduino encrypts or decrypts it.
4. The result passes through the serial port to a Python desktop program.
5. The receiver shows the text after decrypting it with the correct key.

![Android app for encrypted messaging](/images/projects/body/secure-messaging-arduino-bluetooth-1.webp "The phone app selects a cipher and sends the text over Bluetooth — Source: project documentation")

## Five Ciphers Compared

The test was repeated ten times on 100-character texts, with these averages:

| Cipher | Encrypt | Decrypt | Memory | Security level |
|---|---|---|---|---|
| Atbash | 1.9 ms | 1.8 ms | 108 bytes | Very weak |
| Caesar | 2.1 ms | 2.0 ms | 112 bytes | Very weak |
| Affine | 3.4 ms | 3.3 ms | 148 bytes | Weak to medium |
| Vigenère | 6.8 ms | 6.5 ms | 204 bytes | Medium |
| One-Time Pad | 9.2 ms | 9.0 ms | 348 bytes | Very high in theory |

The first four ciphers run on the Arduino. The **One-Time Pad** was placed in the user app because memory is tight. Its theoretical strength depends on a random key as long as the message and used only once.

## Documented Results

- Messages were sent and received between phone and computer through the Arduino.
- Atbash was the fastest, and the One-Time Pad used the most memory.
- The HC-05 receive line needed a voltage divider because it does not accept 5 V directly.

## Limitations of the Current Version

- Classical ciphers are good for teaching but **not enough to protect sensitive data today**.
- AES, RSA and SHA-256 appear only in the theoretical comparison and were not implemented.
- Communication is limited to short Bluetooth range.

## Possible Future Development

The project proposes moving to an ESP32 or Raspberry Pi to run AES and RSA, and building hybrid encryption with secure key exchange.

## Planning a Similar System?

To build a secure device-to-device communication system for your organisation or academic project, contact the **Techno Enjaz office**. We discuss the need first and then propose clear stages, whether you are in Syria, Saudi Arabia or the Gulf.
