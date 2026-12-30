# Campus Affiliation AI

An independent educational **artificial neural network (ANN)** experiment that predicts fictional campus affiliation from seven synthetic features. Built in Python with TensorFlow/Keras, reproducible data generation, a REST API and a bilingual, browser-only interactive demo.

> **Educational simulation only.** No real people, universities, student records or identity data are used. Do not use the output to grant or deny entry, verify identity, or make decisions about people.

## Live demo

[Launch Campus Affiliation AI](https://campus-affiliation-ai.onrender.com/) — try the trained model using fictional inputs in English or Arabic, without installing dependencies or creating an account. The hosted demo runs the exported weights in your browser; the REST API is available for local use. The dashboard includes an interactive ANN experiment, session-only prediction history, downloadable fictional results, learning curves, a confusion matrix, and dataset/model details.

## Evaluation

The published artifact was trained with seed 42, using 3,212 raw synthetic observations (including injected duplicates), then 3,155 unique records. Train / validation / held-out test sizes: 1,893 / 630 / 632. Identical observed feature vectors are grouped into one partition; median imputation and standardization are fit on the training partition only.

| Held-out metric | ANN | Teaching-rule baseline | Majority baseline |
| --- | ---: | ---: | ---: |
| Accuracy | 99.21% | 99.53% | 67.56% |
| Precision (class 1) | 98.54% | 98.56% | 0.00% |
| Recall (class 1) | 99.02% | 100.00% | 0.00% |
| F1 (class 1) | 98.78% | 99.27% | 0.00% |

The ANN predicted 627 of 632 test labels correctly (424 TN, 3 FP, 2 FN, 203 TP). ROC-AUC: 0.9983. Early stopping ran 24 epochs and restored the weights from epoch 15. The simple rule performs slightly better — an important and expected observation because it generated the labels. These results measure learning on synthetic data, **not performance on real people or a real access system**.

![Actual training loss, held-out confusion matrix and accuracy comparison](artifacts/evaluation.png)

## Experiment design

- Seven inputs: six fictional binary indicators and one numeric score.
- Artificial labels: class 1 if at least five binary indicators are 1 and the pre-corruption score is at least 50; otherwise class 0. Missingness and outliers are injected after labeling.
- Dense network: **7 → 16 (ReLU) → 8 (ReLU) → 1 (sigmoid)**; 273 trainable parameters, Adam (0.002), binary cross-entropy, early stopping, threshold 0.5.
- Train-independent test metrics, an explicit reference-rule baseline and majority-class baseline.
- Keras artifact, portable JSON parameters, and matching Python/JavaScript inference. The sigmoid score is uncalibrated.

| Input | Accepted value |
|---|---|
| id_exists | 0 or 1, fictional indicator only |
| enrollment_status | 0 or 1 |
| card_status | 0 or 1 |
| record_match | 0 or 1 |
| access_valid | 0 or 1, fictional validity only |
| account_status | 0 or 1 |
| extra_verification_score | 0–100 |

## Run locally

Clone this repository and run from its root (Python 3.12 recommended):

```bash
python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m campus.train
python -m campus.report
```

On Windows, activate with `.venv\Scripts\activate`. Retraining rewrites the synthetic data, model, and browser bundle; the seed is fixed, but small numerical differences can occur across systems. Refresh the README evaluation figures if the training result changes.

### Interactive browser demo

```bash
python -m http.server 8080 --directory demo
```

Open http://localhost:8080. Switch Arabic/English, set any fictional feature values, run the real exported ANN in your browser and compare with the reference rule. No server-side data or external API key is required.

The optional browser smoke test checks the responsive Arabic/English interface, prediction controls, chart switching, history, and local JSON export:

```bash
npm install --no-save playwright
npx playwright install chromium
node tests/test_ui.js
```

### REST API

```bash
python -m pip install -r requirements-api.txt
uvicorn campus.api:app
```

Visit http://127.0.0.1:8000/docs for OpenAPI documentation, or send a fictional case:

```bash
curl -X POST http://127.0.0.1:8000/predict \
  -H 'Content-Type: application/json' \
  -d '{"id_exists":1,"enrollment_status":1,"card_status":1,"record_match":1,"access_valid":1,"account_status":1,"extra_verification_score":75}'
```

### Tests

```bash
python -m pip install -r requirements-ci.txt
python -m unittest discover -s tests -v
node tests/test_demo.js
```

Python checks cover reproducibility, grouped splits, train-only preprocessing, model artifact consistency, input validation, and API behavior. The JavaScript test compares 24 outputs directly with stored Keras predictions. CI runs these lightweight checks; TensorFlow is needed only for retraining.

## Repository guide

| Path | Purpose |
|---|---|
| `campus/dataset.py` | Synthetic data generation and deduplication |
| `campus/train.py` | Preprocessing, training, evaluation and export |
| `campus/inference.py`, `campus/api.py` | Dependency-light ANN inference and API |
| `campus/report.py` | Reproducible evaluation chart |
| `data/synthetic.csv` | Generated, non-identifying dataset |
| `artifacts/` | Trained Keras model, weights, metrics, fixture and chart |
| `notebooks/01_ann_experiment.ipynb` | Reproducible educational notebook |
| `demo/` | Bilingual client-side simulation |
| `tests/`, `.github/workflows/` | Regression tests and CI |

## Limitations

This project's labels are generated by a simplified rule, so high test accuracy is expected. Synthetic grouping prevents exact-vector leakage but cannot establish generalization to authentic data. The ANN's score is not calibrated; neither the network nor the rule constitutes a real security policy. The project does not implement real identity verification, data collection, authorization or institutional integration.

## العربية

مشروع تعليمي مستقل يشرح التصنيف الثنائي للانتماء الافتراضي للحرم الجامعي باستخدام شبكة عصبية اصطناعية (ANN)، وبيانات مصطنعة بالكامل. يشمل توليد البيانات، المعالجة المسبقة وتقسيم البيانات دون تسرب المتجهات المتطابقة، تدريب Keras، تقييم مجموعة اختبار مستقلة، واجهة تفاعلية بالعربية والإنجليزية، وواجهة REST. النتائج للتعلّم فقط ولا تمثل صلاحية دخول حقيقية أو دليلًا على إمكانية تطبيق النموذج على أشخاص حقيقيين.
