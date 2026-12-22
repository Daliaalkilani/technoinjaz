# SmartWire: AI News Aggregation and Rewriting Platform

**SmartWire is a web platform that collects news from many sources and prepares it for publishing.** It fetches news automatically, groups similar stories and presents them to an editor. Once approved, AI rewrites the story as a short article.

The project's most useful result is practical: the estimated language-model cost fell from **$123.57 to $6.96 a month**, about 94%, after choosing a cheaper model and processing less often.

## Project Facts

| Item | Details |
|---|---|
| Project type | Web platform for news management and editing automation |
| Field | Digital media, natural language processing |
| Project status | Implemented platform, tested with its usage logs and costs analyzed |
| Techno Enjaz role | Technical support and assistance to the students during project development |
| Core technologies | Laravel, SQLite, Bootstrap 5, NewsAPI, RSS, language models (GPT-OSS-120B and GLM-4.5-Flash), Telegram bot |
| Outputs | Aggregation, summaries, translation, rewriting, credibility estimate, preferences, notifications |

## The Problem

Editors follow dozens of sources a day, read the same story in different versions, then summarize and rewrite it by hand. Leaving the job entirely to AI creates another problem: errors may be published without review, and costs rise quietly as requests grow.

## Techno Enjaz's Role

The project was carried out academically by the students, with **technical assistance and support from Techno Enjaz during development**. It is shown among the office's work as an example of its support for content platforms that control AI cost and keep people in charge of decisions.

## A Story's Path through SmartWire

1. The platform fetches news from **NewsAPI and RSS feeds**.
2. It detects and groups similar stories.
3. It summarizes the story and estimates its credibility.
4. The user accepts or rejects it.
5. The language model writes a short article from the accepted story.
6. A notification reaches the user in the platform or through a Telegram bot.

![SmartWire article page with AI summary and credibility indicator](/images/projects/body/smartwire-ai-news-platform-1.webp "Summary, credibility indicator, translation and listening options on one page — Source: project documentation")

## What Readers and Administrators Get

Readers can save and react to stories, translate them into several languages, question a news assistant, and choose the countries and topics they care about. Administrators control sources, blocked words, users and the language model in use.

![News category weights in SmartWire](/images/projects/body/smartwire-ai-news-platform-2.webp "Category weights decide how suggested news is ordered — Source: project documentation")

## How the Cost Came Down

| Item | Before | After |
|---|---|---|
| Main model | GLM-5.1 | GPT-OSS-120B |
| Processing interval | Every 15 minutes | Every 5 hours |
| Estimated monthly cost | $123.57 | $6.96 |

The team spotted the problem after the system used $5 of credit on its first day through 7,173 repeated requests. The lesson is clear: **model price alone is not enough, because request volume may be the bigger cost.** Writing full articles also accounted for 55.3% of the text the models produced.

## Limitations of the Current Version

- It depends on external sources and cloud models, so their availability affects it.
- The credibility indicator is an automated estimate and does not replace journalistic verification.
- SQLite suits this stage; growth may need a larger database.

## Possible Future Development

The project proposes caching repeated translations, adding sources, recommending stories by reader interest, and analyzing sentiment in news coverage.

## Planning a Similar System?

Do you need a news platform or content automation system? The **Techno Enjaz office** works from Syria with clients and students in Saudi Arabia and the Gulf, and can review your idea and suggest a realistic scope. Get in touch to discuss the requirements.
