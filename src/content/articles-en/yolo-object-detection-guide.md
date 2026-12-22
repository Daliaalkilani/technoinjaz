<!--
FILE: 02-article.md
PURPOSE: Published article content
VERIFICATION DATE: 2026-12-11
-->

SEO Title: What Is YOLO? Object Detection Explained and Custom Training

Meta Description: YOLO object detection explained: how it works, how to prepare data, train a custom model and read mAP, precision and recall, with real vision projects.

Suggested Slug: yolo-object-detection-guide


# What Is YOLO? Object Detection Explained and Custom Training

YOLO is one of the best-known object detection models in computer vision, used in projects for surveillance, education, health and industry. The name stands for You Only Look Once: the model looks at an image once and outputs every object in it, with each object's location and type. In this article we explain how YOLO works, how to prepare your data and train your own model, and how to read the evaluation results, with examples from projects we built.

## How does YOLO work?

Object detection means two things at once: locating an object with a bounding box, and classifying its type. YOLO does both in a single pass through the neural network, which makes it fast enough to run on live camera video. For each object, the model outputs the box coordinates, the class name and a confidence score between 0 and 1.

YOLO has gone through many versions, and the Ultralytics library is the most widely used way to train and run it from Python today. The newest model in its documentation is currently YOLO26, while several of our projects used YOLOv8.

![Screenshot from the Ultralytics documentation for the detection task, showing an image with bounding boxes around objects and their confidence scores](/images/articles/body/yolo-object-detection-guide-1.avif "YOLO output on an image: one box per object with its confidence score and class — Source: Ultralytics Docs")

## Examples from projects we built

- [AI weapon detection](/en/projects/weapon-detection-yolo-ai): two trained YOLOv8 models, one for knives and one for pistols, with OpenCV for video processing.
- [Computer vision calorie counter](/en/projects/calorie-counter-computer-vision): YOLO through Ultralytics recognizes foods and shows their nutrition values per 100 g, with data prepared on Roboflow and training on Google Colab.
- [Workplace presence tracking](/en/projects/employee-presence-tracking): YOLOv8 detects people, and DeepSORT gives each person a stable ID across frames to time their presence.
- [Exam cheating detection](/en/projects/exam-computer-vision-monitoring): YOLO with MediaPipe to monitor student behavior.

## Step 1: Prepare the data

A model's quality starts with its data. You need images that resemble the real conditions the model will work in: different lighting, different angles and varied backgrounds. Then you draw a box around every object in every image, set its class, and split the images into training, validation and test sets.

Tools such as Roboflow make labeling and splitting easier and add image augmentation such as rotation, horizontal flipping, lighting changes, cropping and added noise, which is what we did in the calorie counter project.

## Step 2: Training

In Ultralytics you load a pretrained model, such as the small yolo26n, then train it on a YAML data file that sets the image paths and class names. The documented defaults are 100 epochs, a 640-pixel image size and a batch of 16 images, and you can choose to train on a GPU or on the CPU.

When training ends, the results are in the runs/detect/train folder. The key files are best.pt, the best weights the model reached, last.pt, the latest weights, and results.csv, which logs the metrics for every epoch.

![Screenshot from the Ultralytics documentation for train mode, showing the training command, its output and the training progress log](/images/articles/body/yolo-object-detection-guide-2.avif "Train mode in Ultralytics: the training command and its output while the model trains — Source: Ultralytics Docs")

## Step 3: Reading the evaluation results

- **IoU:** the overlap between the box the model predicted and the true box.
- **Precision:** of everything the model called an object, the share that was correct.
- **Recall:** of all the objects actually present, the share the model found.
- **mAP50:** mean average precision at an overlap threshold of 0.50.
- **mAP50-95:** mean average precision across overlap thresholds from 0.50 to 0.95 in steps of 0.05, a stricter measure.
- **F1:** the harmonic mean of precision and recall.

How do you read them in practice? If mAP is low, the model needs general improvement. If mAP50-95 is much lower than mAP50, the model finds objects but its boxes are imprecise. If recall is low, the model misses objects that are there, and the fix is usually more, and more varied, data for that class.

![Screenshot from the performance-metrics guide in the Ultralytics documentation, showing the confusion matrix and precision-recall curves](/images/articles/body/yolo-object-detection-guide-3.avif "Confusion matrix and precision-recall curves in the performance metrics guide — Source: Ultralytics Docs")

## Common mistakes

- Training images all taken in ideal conditions, so the model fails in the real world.
- Inaccurate or inconsistent labeling across images.
- Evaluating the model on images it saw during training, which shows results higher than reality.
- Reporting an accuracy figure without stating the metric or the data it was measured on.

## Conclusion

YOLO is a strong choice for any project that needs fast object detection, from security surveillance to educational apps. The secret is good data and precise labeling, then reading the metrics with understanding so you know where the model is weak and how to improve it.


If your project needs computer vision, browse [our projects](/en/projects) or [contact us](/en/contact).

## References

- [Ultralytics — guide to YOLO performance metrics](https://docs.ultralytics.com/guides/yolo-performance-metrics/)
- [Ultralytics — train mode](https://docs.ultralytics.com/modes/train/)
- [Ultralytics — object detection task](https://docs.ultralytics.com/tasks/detect/)
