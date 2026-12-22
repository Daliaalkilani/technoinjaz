# Modeya: Design and Order Dresses Online with AI

**Modeya** is a web platform where a customer designs her dress before it is sewn. She picks the neckline, fabric, skirt, train and ornaments, AI generates an image of the design, and she sends it to a tailor for a quote and production.

The platform brings six roles into one system: administrator, customer, designer, tailor, exchange center and support agent. It also includes a ready-made dress store and live chat between customer and tailor.

## Project Facts

| Item | Details |
|---|---|
| Project type | Web platform for designing and selling fashion |
| Field | E-commerce, fashion, generative AI |
| Project status | Built and deployed on a live server, according to the report |
| Techno Enjaz role | Technical support and assistance to the students during project development |
| Core technologies | React, TypeScript, Vite, Tailwind CSS, FastAPI, SQLite, SQLAlchemy, OpenAI API, WebSocket, JWT, Nginx |
| Outputs | Design studio, store, quotes, live chat, internal wallet, admin panel |

## The Problem

Online stores sell ready-made dresses, while made-to-order tailoring still depends on scattered photos and messages. Customers struggle to describe what they want, tailors struggle to price it, and there is no clear record that protects both sides.

## Techno Enjaz's Role

The project was carried out academically by the students, with **technical assistance and support from Techno Enjaz during development**. It is shown among the office's work as an example of its support for multi-party e-commerce platforms that bring AI into the buying experience.

## A Dress's Journey through the Platform

1. The customer opens the **design studio** and chooses dress parts and image quality.
2. The system generates the design image through OpenAI, and she can save it to her account.
3. She sends the design to a tailor and discusses it in live chat.
4. The tailor sends a quote and starts work once it is approved.
5. The customer follows the order until delivery.

![Modeya design studio assets with necklines and skirts](/images/projects/body/modeya-fashion-design-platform-1.webp "The library of dress parts a customer chooses from before generating a design — Source: project documentation")

## Roles in Modeya

| Role | What they can do |
|---|---|
| Customer | Design with AI, buy, follow orders |
| Designer | Show her work and add new designs |
| Tailor | Receive requests, send quotes, track production |
| Administrator | Manage users, products, orders and studio assets |
| Exchange center | Process balance requests |
| Support agent | Answer user questions |

![Store product management in Modeya](/images/projects/body/modeya-fashion-design-platform-2.webp "Managing the dresses shown in the store from the administrator panel — Source: project documentation")

## Protecting Each Party

The internal wallet is designed around **escrow**: the amount is held when the order is ready, then released to the tailor after delivery is confirmed and a 15-day grace period ends. Revenue is split by preset percentages between platform, designer and tailor.

## Technical Architecture

- **Front end:** React, TypeScript and Tailwind CSS.
- **Back end:** FastAPI with a 23-table SQLite database.
- **Security:** JWT sessions, bcrypt password hashing and HTTPS.
- **Communication:** live chat over WebSocket and an AI support bot.

## Documented Results

The project reached deployment on a live server and documents the full customer, designer, tailor and administrator interfaces. The report includes no sales figures and no measure of how closely the generated designs match the finished dress.

## Limitations of the Current Version

- It runs in the browser, with no separate mobile app.
- It is not connected to shipping companies; order tracking is internal.
- It covers women's dresses only.
- Some generated images are stored in the user's browser, so they are hard to reach from another device.

## Possible Future Development

The plan starts with moving design images to server storage, then expanding to other clothing categories, a mobile app and shipping integration.

## Planning a Similar System?

To build a fashion platform or multi-vendor online store for your organisation or academic project, contact the **Techno Enjaz office**. We discuss the need first and then propose clear stages, whether you are in Syria, Saudi Arabia or the Gulf.
