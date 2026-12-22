# Smart Reader that Speaks Arabic and English Text from a Camera

Reading a medicine label or a door sign is easy with good sight and a daily barrier without it. This system turns a camera into **a reader that speaks Arabic or English text placed in front of it**.

In good conditions it takes 0.8 to 1.2 seconds from capturing the image to hearing speech.

## Project Facts

| Item | Details |
|---|---|
| Project type | Real-time camera reader |
| Field | Optical character recognition and assistive technology |
| Project status | Implemented and tested in Arabic and English |
| Techno Enjaz role | Technical support and assistance to the students during project development |
| Core technologies | Python, OpenCV, EasyOCR, Edge-TTS, threading |
| Outputs | Live reading, language detection, speech, repeat prevention |

## The Problem

Many tools are designed for clean, scanned documents, while everyday text is tilted, poorly lit or seen by a moving camera. Arabic adds a challenge because its letters connect and change shape by position.

## Techno Enjaz's Role

The project was carried out academically by the students, with **technical assistance and support from Techno Enjaz during development**. It is shown among the office's work as an example of its support for assistive technology that handles Arabic in real time.

## From Image to Speech

1. OpenCV captures a camera frame.
2. The image is improved with grayscale, noise reduction and contrast.
3. **EasyOCR** extracts the text.
4. Cleaning rules remove symbols that should not be spoken.
5. The system detects the language and chooses a voice.
6. **Edge-TTS** speaks the text and does not repeat it while it stays in view.

![Testing Arabic words shown to the camera](/images/projects/body/real-time-arabic-english-ocr-reader-1.webp "Samples from testing the reader on Arabic words held up to the camera — Source: project documentation")

## Performance in Numbers

| Measure | Approximate value |
|---|---|
| Arabic accuracy in good light | 90% |
| English accuracy in good light | 93% |
| Text recognition time | 200–450 ms |
| Speech generation time | 300–600 ms |
| Frame rate | 15–25 frames per second |

Reading and speaking run in parallel, so the camera does not stop during speech.

## How to Get a Better Reading

Hold the page still, light it from the side to reduce glare and let the text fill most of the frame. Shaking and small letters weaken results most.

## Limitations of the Current Version

- Accuracy falls with handwriting, poor light and movement.
- Edge-TTS needs an internet connection.
- Figures are approximate results from the project's own tests, not a large benchmark.
- It should not be the only way to read a medicine dose or safety warning.

## Possible Future Development

Useful steps include a phone app or glasses, offline speech and better training on Arabic handwriting.

To go deeper, read [the AI image classification guide](/en/articles/ai-image-classification).

## Planning a Similar System?

Do you need an Arabic text reading or extraction system? The **Techno Enjaz office** works from Syria with clients and students in Saudi Arabia and the Gulf, and can review your idea and suggest a realistic scope. Get in touch to discuss the requirements.
