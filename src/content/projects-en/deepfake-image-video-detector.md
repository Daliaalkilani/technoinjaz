# Deepfake Detection System for Images and Video

It is not enough for software to say a video is "fake". A reviewer needs to know **where the system saw a problem and whether the models agree**. This project checks images and video with three deep-learning models and shows a heatmap of the areas behind the decision.

The two best single models reached **85.3%** validation accuracy. That is useful for initial screening but not conclusive proof.

## Project Facts

| Item | Details |
|---|---|
| Project type | Image and video analysis system |
| Field | Digital forensics and deep learning |
| Project status | Implemented system with nine training runs compared |
| Techno Enjaz role | Technical support and assistance to the students during project development |
| Core technologies | Python, EfficientNet-B7, Xception, ResNet50, Ensemble, Grad-CAM |
| Outputs | Probability score, heatmap, suspicious frames, model comparison |

## The Problem

Face-swapping tools are now easy to use and can serve fraud or defamation. The human eye does not always catch small blending marks around the mouth or face edge, especially in compressed video.

## Techno Enjaz's Role

The project was carried out academically by the students, with **technical assistance and support from Techno Enjaz during development**. It is shown among the office's work as an example of its support for systems that check digital content and explain their decisions.

## How the System Checks a File

1. The user uploads an image or video.
2. The system extracts frames from the video.
3. Each model analyzes a frame and gives a probability of manipulation.
4. Results are combined with a set weight for each model.
5. **Grad-CAM** generates a heatmap.
6. The most suspicious frames are shown for review.

![Model selection in the deepfake detector](/images/projects/body/deepfake-image-video-detector-1.webp "Users can run one model or combine all three — Source: project documentation")

## Three Models, One Decision

| Model | Validation accuracy | Training time | Weight |
|---|---|---|---|
| EfficientNet-B7 | 85.3% | 81 min | 0.40 |
| Xception | 85.3% | 25 min | 0.35 |
| ResNet50 | 84.4% | 15 min | 0.25 |

## Data Mattered More than the Model

The team trained the same models on three datasets. One reached about 95% in training, then fell to 52–58% in validation. This is **overfitting**: the model memorized examples instead of learning a rule that works on new images. The team chose the setup with lower training accuracy but better results on unseen data.

## Documented Results

The system combines image analysis, video analysis and visual explanation in one interface. Comparing nine runs helped select the final data and models rather than relying on the highest training figure.

## Limitations of the Current Version

- The best single model is wrong in about 15 of every 100 validation cases.
- Accuracy may fall with newer manipulation tools or heavily compressed video.
- A heatmap explains the model's focus. It does not prove manipulation by itself.

## Possible Future Development

The project proposes more varied data, comparing Vision Transformers and better analysis of changes between video frames.

To go deeper, read [the AI image classification guide](/en/articles/ai-image-classification).

## Planning a Similar System?

If you are planning an image analysis or content verification system in Saudi Arabia, the Gulf or Syria, the **Techno Enjaz office** can help you define the requirements and build a prototype you can test. Send us your idea and we will discuss scope and next steps.
