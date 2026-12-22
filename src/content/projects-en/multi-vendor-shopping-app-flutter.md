# Multi-Vendor Shopping App with Flutter and Laravel

A single store differs from an online marketplace in one question: who owns the product and order? This app supports **many vendors in one place**. Each has a panel for its products while administration oversees the system.

The customer experience is built for phones, and vendor and admin panels run in a desktop browser.

## Project Facts

| Item | Details |
|---|---|
| Project type | Mobile app and admin panel |
| Field | E-commerce |
| Project status | Implemented app with three roles |
| Techno Enjaz role | Technical support and assistance to the students during project development |
| Core technologies | Flutter, Laravel, REST API, MySQL |
| Outputs | Shopping app, vendor panel, admin panel, order tracking |

## The Problem

Many shop owners have good products but cannot afford to build or maintain their own app. Customers, meanwhile, jump between many accounts to compare prices and order.

## Techno Enjaz's Role

The project was carried out academically by the students, with **technical assistance and support from Techno Enjaz during development**. It is shown among the office's work as an example of its support for multi-vendor store apps and their management panels.

## The Buying Journey

1. The customer creates an account and confirms their email.
2. They search or filter products by category.
3. They choose size, color and quantity.
4. They review the cart and submit the order.
5. They upload a payment notice for the vendor to check manually.
6. They follow the order status in the app.

![Product details with sizes and colors](/images/projects/body/multi-vendor-shopping-app-flutter-1.webp "Choosing size, color and quantity before adding to cart — Source: project documentation")

## Who Manages What

| Role | Permissions |
|---|---|
| Customer | Products, favorites, cart and own orders |
| Vendor | Own categories, products, photos and orders |
| Administration | Users, vendors and all products and orders |

![Vendor dashboard with product and order statistics](/images/projects/body/multi-vendor-shopping-app-flutter-2.webp "Each vendor has a separate panel for products and orders — Source: project documentation")

## Why Separate the App and Admin Panel?

The **Flutter** app communicates with a **Laravel** server through a REST API. A vendor can update a price in the web panel and it appears in the app without a new release on the customer's phone.

## Documented Results

The project implements shopping, ordering, favorites and vendor and admin panels, with Arabic, English and dark mode. It targeted a response time of two seconds or less but shows no load test proving this with many users.

## Limitations of the Current Version

- Payment review is manual.
- The report does not cover splitting earnings and commissions among vendors.
- A real marketplace needs return, shipping and dispute policies.

## Possible Future Development

Phone notifications, product reviews, shipping integration, automatic commissions and personal recommendations could follow.

To go deeper, read [the mobile app cost guide](/en/articles/mobile-app-cost-saudi).

## Planning a Similar System?

Do you need a multi-vendor store app? The **Techno Enjaz office** works from Syria with clients and students in Saudi Arabia and the Gulf, and can review your idea and suggest a realistic scope. Get in touch to discuss the requirements.
