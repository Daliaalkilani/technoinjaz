# Online Fashion Store with AI Virtual Try-On

A shopper picks a dress, uploads her photo and sees **an approximate image of herself wearing it** before adding it to the bag. That is the core idea of MUSE, a demo fashion store that uses Google Gemini to generate the try-on image.

Around that feature the team built a complete store: product pages with colors and sizes, a bag and favorites, and a separate seller dashboard.

## Project Facts

| Item | Details |
|---|---|
| Project type | Online store with virtual try-on |
| Field | Fashion retail and generative AI |
| Project status | Implemented web app with a shopper interface and seller dashboard |
| Techno Enjaz role | Technical support and assistance to the students during project development |
| Core technologies | React 19, Vite 6, Tailwind CSS 4, Laravel 12, REST API, SQLite, Google Gemini |
| Outputs | Store, virtual try-on, cart and favorites, seller dashboard, stock management |

## The Problem

Store photos show an item on a model, not on the buyer's body or against her skin tone. She hesitates, or orders the item and returns it. A generated image does not remove all doubt, but it offers visual information an ordinary photo cannot.

## Techno Enjaz's Role

The project was carried out academically by the students, with **technical assistance and support from Techno Enjaz during development**. It is shown among the office's work as an example of its support for fashion stores that use image generation to help shoppers decide.

## How Virtual Try-On Works

1. The shopper opens a product page and presses the virtual try-on button.
2. She uploads a clear photo.
3. The server sends her photo and the item's photo to Gemini.
4. The job runs in a separate queue so the page does not freeze.
5. The result appears, and she adds the item or tries another.

![Shopping bag in the fashion store with two dresses and an order summary](/images/projects/body/ai-virtual-try-on-fashion-store-1.webp "The bag shows items, quantities and an order summary before checkout — Source: project documentation")

## What the Seller Manages

| Section | Purpose |
|---|---|
| Overview | Orders and stock alerts |
| Products | Photos, colors, sizes and prices |
| Orders | Reviewing orders and updating status |
| Settings | Store details |

![Seller Studio dashboard in the fashion store](/images/projects/body/ai-virtual-try-on-fashion-store-2.webp "Seller dashboard for orders and stock — Source: project documentation")

## Why Separate the Front End and Server?

The React front end runs independently of the Laravel server, and they communicate through a REST API. A mobile app can later use the same server without rewriting order and stock logic.

## Documented Results

The project delivers the purchase flow, seller dashboard and virtual try-on in one phone-friendly system. The report does not measure the feature's effect on sales or returns.

## Limitations of the Current Version

- The generated image is **approximate and does not guarantee size or drape**.
- Processing personal photos requires a clear privacy policy and the user's consent.
- SQLite suits the demo; a high order volume needs a stronger database.

## Possible Future Development

The project proposes live augmented-reality try-on through the camera, size suggestions and recommendations based on the shopper's taste.

## Planning a Similar System?

If you are planning a fashion store with virtual try-on in Saudi Arabia, the Gulf or Syria, the **Techno Enjaz office** can help you define the requirements and build a prototype you can test. Send us your idea and we will discuss scope and next steps.
