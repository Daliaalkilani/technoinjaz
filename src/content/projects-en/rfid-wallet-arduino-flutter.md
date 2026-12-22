# RFID Card Wallet with a Terminal and Flutter App

A student or employee presents a card, enters a PIN, then pays or checks a balance without cash. That is what this **RFID card wallet** offers. It is designed for closed environments such as a university, company or canteen.

The project has three connected parts: an Arduino Mega terminal, a desktop admin program and a Flutter app where users follow their card and transactions.

## Project Facts

| Item | Details |
|---|---|
| Project type | Terminal and app for an internal wallet |
| Field | Embedded systems and internal payments |
| Project status | Working physical prototype with an admin program and mobile app |
| Techno Enjaz role | Technical support and assistance to the students during project development |
| Core technologies | Arduino Mega 2560, RC522 RFID, 4×4 keypad, 16×2 LCD, Python, Tkinter, SQLite, Flutter |
| Outputs | Balance check, deposit, withdrawal, transfer, transaction log |

## The Problem

Cash in canteens and internal facilities causes queues, change errors and transactions that are hard to trace. These places do not always need a full banking system. An internal balance with a card, a PIN and a clear log may be enough.

## Techno Enjaz's Role

The project was carried out academically by the students, with **technical assistance and support from Techno Enjaz during development**. It is shown among the office's work as an example of its support for terminals linked to management software and mobile apps.

## How a Transaction Works

1. The user holds the card near the **RC522** reader.
2. The Arduino sends the card ID to the admin program over the serial port.
3. The user enters a PIN on the keypad.
4. They choose balance check, deposit, withdrawal or transfer.
5. The program updates the balance in SQLite and logs the transaction.
6. The result appears on the LCD and in the app.

![My card screen in the wallet app with a QR code](/images/projects/body/rfid-wallet-arduino-flutter-1.webp "The user's card and QR code for receiving balance in the app — Source: project documentation")

## Terminal Components

| Part | Role |
|---|---|
| Arduino Mega 2560 | Runs the reader, display and keypad |
| RC522 | Reads the RFID card |
| 4×4 keypad | Enters the PIN and amount |
| 16×2 LCD | Shows instructions and results |
| Potentiometer | Sets display contrast |

## Protection

The card alone is not enough; a PIN is also required. PINs are not stored in plain text, and every event is logged. Some RFID card IDs can still be cloned, so a commercial version needs cards with encrypted authentication.

## Documented Results

The prototype carried out balance checks, deposits, withdrawals and transfers between accounts, with data synchronized between the terminal, admin program and app.

## Limitations of the Current Version

- The balance is internal, not a bank account, and the system is not meant for public payments.
- The terminal needs a connected computer.
- A lost card cannot be frozen instantly.

## Possible Future Development

The project proposes fingerprint verification, NFC support, cloud sync over Wi-Fi and freezing a card from the app.

## Planning a Similar System?

To build a card system or internal wallet for your organisation or academic project, contact the **Techno Enjaz office**. We discuss the need first and then propose clear stages, whether you are in Syria, Saudi Arabia or the Gulf.
