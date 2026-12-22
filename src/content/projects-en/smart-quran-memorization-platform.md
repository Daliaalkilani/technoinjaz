# Smart Quran Memorization Platform with Voice Recitation

The hardest part of memorizing is keeping it. A learner memorizes a new page while an older one quietly fades. The **smart Quran memorization platform** organizes daily portions and review, and lets learners recite aloud and see which words differed.

The platform does not judge tajweed or articulation. **Learning with a skilled teacher remains essential.**

## Project Facts

| Item | Details |
|---|---|
| Project type | Educational web platform |
| Field | Quran education and learning technology |
| Project status | Implemented platform with Arabic and English interfaces |
| Techno Enjaz role | Technical support and assistance to the students during project development |
| Core technologies | Laravel 12, MySQL, Filament, Quran Cloud API, SM-2, Levenshtein, Gemini 3 Flash |
| Outputs | Daily portion, recitation, smart review, tests, statistics |

## The Problem

Not every learner has someone to listen to them daily. Review often relies on memory or a fixed schedule that treats a mastered surah and a weak one the same way.

## Techno Enjaz's Role

The project was carried out academically by the students, with **technical assistance and support from Techno Enjaz during development**. It is shown among the office's work as an example of its support for learning platforms that track each learner and time their reviews.

## How Review Dates Are Set

The platform uses the **SM-2** spaced repetition algorithm. When verses are recited easily, the next review moves further away. When the learner struggles, the verses return soon. Time goes where it is needed.

![Surah list in the memorization platform](/images/projects/body/smart-quran-memorization-platform-1.webp "Choosing a surah and following progress — Source: project documentation")

## Recitation Steps

1. The learner chooses a surah and a range of verses.
2. They hide the text to recite from memory.
3. They record their recitation in the browser.
4. The platform turns speech into text and compares it with the verses.
5. The Levenshtein algorithm measures the difference.
6. The score, correct words and places to review appear.

![Voice recitation result with word analysis](/images/projects/body/smart-quran-memorization-platform-2.webp "After recitation the platform shows the match rate and correct words — Source: project documentation")

## Other Ways to Test

- Complete the verse.
- Multiple choice.
- Full recitation test.
- A simple tajweed guide for learning, not assessment.

## Documented Results

The project connects Quran text from the Quran Cloud API to daily portions, recitation, tests and a statistics panel. The report shows successful recitations but has no study measuring improvement across a group of learners.

## Limitations of the Current Version

- Speech recognition can err, marking a correct word as different or the reverse.
- The platform does not assess tajweed or cover all readings.
- It runs in the browser, with no separate mobile app.

## Possible Future Development

Proposed steps include a phone app, a teacher account for following students, and support for other narrations under specialist supervision.

## Planning a Similar System?

Do you need a learning platform? The **Techno Enjaz office** works from Syria with clients and students in Saudi Arabia and the Gulf, and can review your idea and suggest a realistic scope. Get in touch to discuss the requirements.
