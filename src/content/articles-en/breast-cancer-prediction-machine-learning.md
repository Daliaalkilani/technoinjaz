# Breast Tumour Prediction with Machine Learning: How Algorithms Tell Benign from Malignant

**Breast tumour prediction with machine learning means training an algorithm on cases with a known outcome so it can estimate, from cell measurements, whether a mass is benign or malignant.** The result supports the doctor's decision. It does not replace a biopsy or a clinical diagnosis.

The disease is common enough to make this matter. The World Health Organization estimates that about 2.4 million women were diagnosed with breast cancer in 2024 and about 694,000 died of it. It was the most common cancer among women in 164 of 186 countries [1].

![A mammography machine in an examination room](/images/articles/body/breast-cancer-prediction-machine-learning-1.webp "A mammography machine: this scan finds the mass before its cells are analysed — Source: Bill Branson / NCI, Wikimedia Commons, public domain")

## What Separates a Benign Tumour from a Malignant One?

A benign tumour does not invade nearby tissue or spread to other organs. A malignant one can do both. Under the microscope, malignant nuclei tend to be larger and less regular in shape.

That visual difference is what the algorithm learns, once it is turned into numbers: radius, perimeter, area, smoothness, concavity and symmetry.

## What Data Does the Algorithm Learn From?

The best-known teaching dataset is **Breast Cancer Wisconsin (Diagnostic)** in the UCI repository. It holds 569 cases, each with 30 numeric features computed from a digitised image of a fine-needle sample of a breast mass [2].

| Item | Value |
|---|---|
| Cases | 569 |
| Benign | 357 |
| Malignant | 212 |
| Base measurements per nucleus | 10, including radius, texture, perimeter, area and concavity |
| Final features | 30: the mean, standard error and worst value of each measurement |

The data is small and clean, which is why it is popular for teaching. It is also why it is not enough to judge a system meant for a hospital.

## Building the Classifier Step by Step

1. **Clean the data:** handle missing and duplicate values and confirm the reference diagnosis.
2. **Scale the features:** area is measured in hundreds and smoothness in hundredths, and some algorithms lean towards the larger number.
3. **Split the data:** one part for training and one the model only sees at test time. The same patient must not appear in both.
4. **Train and compare:** try several algorithms under the same conditions.
5. **Evaluate:** read both kinds of error, not overall accuracy alone.

## Five Algorithms on the Same Data

Random forest is often described as the best choice for this task. We ran five scikit-learn 1.10 algorithms on the dataset at Techno Enjaz, with near-default settings, feature scaling and five-fold cross-validation. These are the averages we got:

| Algorithm | Accuracy | Sensitivity to malignant | Specificity | How it works |
|---|---|---|---|---|
| SVM | 97.7% | 95.8% | 98.9% | Finds the widest boundary between the classes |
| Logistic regression | 97.4% | 94.4% | 99.2% | Weighs the features and outputs a probability |
| KNN | 96.3% | 92.5% | 98.6% | Compares a case with its nearest neighbours |
| Random forest | 95.3% | 92.9% | 96.6% | Hundreds of trees vote |
| Decision tree | 91.0% | 85.9% | 94.1% | A chain of yes/no questions |

Two simple models beat random forest here. The gap between the top four is small and could change with another split, so it does not prove that one algorithm is medically better. The practical lesson is to start simple and make extra complexity earn its place.

## Why Accuracy Is Not Enough

The two errors are not equal. Calling a malignant tumour benign can delay treatment. The opposite mistake leads to an extra test and worry.

- **Sensitivity (recall):** how many of the malignant cases the model found.
- **Specificity:** how many benign cases it left without a false alarm.
- **AUC:** how well it ranks cases from lower to higher risk.

In our run, 95.8% sensitivity means about 4 in every 100 malignant cases were missed. That is good for a teaching exercise and unacceptable as the only decision for a patient.

## Is AI Really Used in Breast Cancer Screening?

Yes, but for a different task: reading mammograms alongside doctors. The strongest evidence is Sweden's randomised MASAI trial, with about 106,000 women aged 40 to 74. Its final results appeared in The Lancet in 2026 [3][4].

![A mammogram showing a small cancerous lesion](/images/articles/body/breast-cancer-prediction-machine-learning-2.webp "A mammogram with a small cancerous lesion: this kind of image is what AI-supported screening systems read — Source: National Cancer Institute (NCI), Wikimedia Commons, public domain")

Cancers that appeared between two screening rounds fell by 12% with AI-supported reading (82 cases against 93). Earlier reports from the same trial put the drop in radiologists' reading workload at 44%. A doctor kept the decision in both arms.

## Limits Every Project Should State

- **Different data:** a model trained on one hospital's patients can weaken on other machines or populations.
- **Explanation:** doctors need to see which features raised the risk, not a bare number.
- **Privacy:** medical images and reports are sensitive and must be de-identified before training.
- **Regulation:** software that takes part in diagnosis needs clinical evaluation and approval from the health authority.

## Turning the Idea into a Project

Start with the Wisconsin dataset to build the full pipeline, then move to mammograms or tissue images if licensed data is available. Our [breast cancer diagnosis project](/en/projects/breast-cancer-diagnosis-ai) shows a related system, and the article on [AI image classification](/en/articles/ai-image-classification) explains the move from tables to images.

If you are planning a medical decision-support system for a clinic or university in Saudi Arabia, the Gulf or Syria, Techno Enjaz can help through its [AI solutions](/en/services/ai-solutions) service to define the data you need and build a measurable prototype.

> This article is technical education, not medical advice. See a doctor about any lump or change in the breast, even if it does not hurt.

*Cover image — Source: Bill Branson / NCI, Wikimedia Commons, public domain.*

## References

1. World Health Organization — Breast cancer, fact sheet, 3 July 2026  
   https://www.who.int/news-room/fact-sheets/detail/breast-cancer

2. W. Wolberg et al. — Breast Cancer Wisconsin (Diagnostic), UCI Machine Learning Repository, 1993  
   https://doi.org/10.24432/C5DW2B

3. J. Gommers et al. — MASAI trial, The Lancet 407(10527), 505–514, 2026  
   https://doi.org/10.1016/S0140-6736(25)02464-X

4. Lund University — AI support in breast cancer screening: Fewer missed cancer cases  
   https://www.lunduniversity.lu.se/article/ai-support-breast-cancer-screening-fewer-missed-cancer-cases

5. scikit-learn 1.10 — load_breast_cancer dataset documentation  
   https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_breast_cancer.html
