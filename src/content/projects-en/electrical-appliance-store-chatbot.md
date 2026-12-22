# Online Electrical Appliance Store with a Customer Support Bot

Buyers of electrical appliances need a technical answer before a price: what is the power rating, and does it suit the home? This store brings **products, ordering, shipping and support** into one platform and adds a bot that answers common questions at once.

The bot follows set rules and passes a question to the support team when it has no suitable answer.

## Project Facts

| Item | Details |
|---|---|
| Project type | Specialist online store |
| Field | E-commerce and customer service |
| Project status | Implemented web application with three roles |
| Techno Enjaz role | Technical support and assistance to the students during project development |
| Core technologies | Laravel, PHP, MySQL, AJAX, Bootstrap, Bcrypt/Argon2 |
| Outputs | Store, support bot, internal wallet, shipping management, dashboards |

## The Problem

Many shops take orders by phone and chat. Product details and addresses get lost, staff repeat the same answers, and customers must call again to learn where their order is.

## Techno Enjaz's Role

The project was carried out academically by the students, with **technical assistance and support from Techno Enjaz during development**. It is shown among the office's work as an example of its support for specialist stores that need ordering, shipping and support in one system.

## From Browsing to Delivery

1. The customer searches for a product or reaches it through categories and tags.
2. They add it to the cart or favorites.
3. The store calculates the shipping fee by governorate.
4. The order is submitted and appears to the administrator.
5. The shipping employee updates its status, and the customer follows it from their account or through the bot.

![Product page in the electrical appliance store](/images/projects/body/electrical-appliance-store-chatbot-1.webp "Products shown with categories and search — Source: project documentation")

## What the Support Bot Answers

| Question type | What the bot does |
|---|---|
| Product information | Shows the available data |
| Common technical question | Answers from an approved list |
| Order status | Tracks the order from its details |
| Anything outside its scope | Passes it to the support team |

Rules make answers predictable and easy to review, but the bot cannot understand every new phrasing the way a language model might.

## Roles and Protection

The **administrator** manages products, users and wallet top-up requests. The **shipping employee** handles delivery, and the **customer** uses the cart, favorites and internal wallet. Passwords are stored hashed and recovered with a one-time code, with measures against the common web risks listed by OWASP.

![Electrical store dashboard](/images/projects/body/electrical-appliance-store-chatbot-2.webp "Administrator dashboard for products and orders — Source: project documentation")

## Documented Results

The project delivers a full purchase cycle from product display to shipment tracking, with separate panels for its three roles. The report gives no figures for performance under load or number of users.

## Limitations of the Current Version

- The store is a website, with no mobile app.
- The bot is limited to prepared questions and rules.
- Wallet top-up requests need manual review by the administrator.

## Possible Future Development

The store could grow with a phone app, a language-model bot linked to the product catalog, and suggestions for compatible parts.

## Planning a Similar System?

To build a specialist online store for your organisation or academic project, contact the **Techno Enjaz office**. We discuss the need first and then propose clear stages, whether you are in Syria, Saudi Arabia or the Gulf.
