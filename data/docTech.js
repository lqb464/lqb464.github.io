/**
 * Doc-Tech Knowledge Notebook Data
 * ---------------------------------------------------------------------------
 * Technical reference notes aligned with Data Science, Deep Learning, MLOps,
 * and Analytical SQL workflows. Add categories or topics freely.
 */
window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};

window.PORTFOLIO_DATA.docTech = [
  {
    id: 'ml-evaluation',
    title: 'Validation & Evaluation',
    icon: 'sliders',
    source: 'notes/validation_ml.md',
    description: 'Temporal splitting, leakage prevention, probability calibration, and SHAP diagnostics.',
    topics: [
      {
        id: 'temporal-validation',
        title: 'Temporal & Leakage-Aware Validation',
        summary: 'Why random splits fail on time-ordered data and how to lock decisions before touching holdout.',
        details: [
          {
            type: 'text',
            content: [
              'In transactional fraud detection and customer segmentation, future behavior cannot inform past predictions. Random K-fold cross-validation leaks temporal context, feature distributions, and post-outcome aggregations into training folds.',
              'A disciplined protocol separates model selection, calibration, threshold locking, and final holdout evaluation into strictly chronological windows.'
            ]
          },
          {
            type: 'flow',
            title: 'Leakage-Free Evaluation Protocol',
            steps: [
              'Split raw events chronologically into `Train`, `Validation/Calibration`, and locked `Holdout` windows.',
              'Compute rolling features (e.g., RFM recency/monetary, velocity counts) strictly before each reference cutoff timestamp.',
              'Compare candidate model families on temporal validation folds only.',
              'Fit the probability calibrator and lock the operating threshold before evaluating the final holdout once.'
            ]
          },
          {
            type: 'code',
            language: 'python',
            title: 'Chronological cutoff guard',
            content: [
              'import pandas as pd',
              '',
              'def split_by_cutoff(df: pd.DataFrame, ts_col: str, val_start: str, test_start: str):',
              '    train = df[df[ts_col] < val_start].copy()',
              '    val   = df[(df[ts_col] >= val_start) & (df[ts_col] < test_start)].copy()',
              '    test  = df[df[ts_col] >= test_start].copy()',
              '    assert train[ts_col].max() < val[ts_col].min()',
              '    assert val[ts_col].max() < test[ts_col].min()',
              '    return train, val, test'
            ].join('\n')
          }
        ]
      },
      {
        id: 'calibration-thresholding',
        title: 'Calibration & Cost-Sensitive Thresholding',
        summary: 'Aligning raw model scores with real probabilities and manual-review capacity limits.',
        details: [
          {
            type: 'text',
            content: [
              'Tree ensembles trained with class weighting or aggressive regularization often output well-ordered rankings (`PR-AUC`) whose raw scores are poorly calibrated probabilities.',
              'Fitting an `IsotonicRegression` or Platt scaling layer on a disjoint validation window turns scores into trustworthy risk estimates for review-budget allocation.'
            ]
          },
          {
            type: 'table',
            title: 'Calibration Method Tradeoffs',
            headers: ['Method', 'Assumption', 'Data Need', 'Best Fit'],
            rows: [
              ['Platt Scaling (Sigmoid)', 'Log-odds linear shift', 'Small validation set', 'SVM / well-behaved log-odds'],
              ['Isotonic Regression', 'Monotonic mapping', 'Larger validation set', 'Tree ensembles (XGBoost) with enough samples'],
              ['Temperature Scaling', 'Single logit scalar', 'Moderate val set', 'Neural classifiers preserving top-1 argmax']
            ]
          },
          {
            type: 'code',
            language: 'python',
            title: 'Budget-constrained threshold selection',
            content: [
              'import numpy as np',
              'from sklearn.isotonic import IsotonicRegression',
              '',
              'calibrator = IsotonicRegression(out_of_bounds="clip")',
              'calibrator.fit(raw_val_scores, y_val)',
              'calibrated_val = calibrator.predict(raw_val_scores)',
              '',
              '# Lock threshold for a 1% manual-review capacity budget',
              'review_budget = 0.01',
              'locked_threshold = float(np.quantile(calibrated_val, 1.0 - review_budget))'
            ].join('\n')
          }
        ]
      },
      {
        id: 'shap-error-analysis',
        title: 'SHAP Interpretability & Error Analysis',
        summary: 'Auditing false positives, subgroup slices, and boundary uncertainty.',
        details: [
          {
            type: 'points',
            title: 'Practical Diagnostic Checklist',
            items: [
              'Inspect `SHAP` global summary plots to verify no proxy leakage feature dominates predictions.',
              'Audit top false positives and false negatives separately by segment, amount tier, or time slice.',
              'For unsupervised clustering (such as RFM KMeans), flag boundary samples with low margin between the nearest and second-nearest centroids for human review.'
            ]
          }
        ]
      }
    ]
  },

  {
    id: 'deep-learning',
    title: 'Deep Learning & PyTorch',
    icon: 'cpu',
    source: 'notes/pytorch_cv_nlp.md',
    description: 'Deterministic training loops, face verification/PAD pipelines, and Seq2Seq NMT.',
    topics: [
      {
        id: 'pytorch-training-loop',
        title: 'Reproducible PyTorch Training Loop',
        summary: 'Deterministic seeds, gradient clipping, early stopping, and clean checkpoint resume.',
        details: [
          {
            type: 'code',
            language: 'python',
            title: 'Deterministic setup & checkpoint save',
            content: [
              'import random',
              'import numpy as np',
              'import torch',
              '',
              'def seed_everything(seed: int = 42) -> None:',
              '    random.seed(seed)',
              '    np.random.seed(seed)',
              '    torch.manual_seed(seed)',
              '    torch.cuda.manual_seed_all(seed)',
              '',
              'def save_checkpoint(path, model, optimizer, epoch, best_metric):',
              '    torch.save({',
              '        "epoch": epoch,',
              '        "model_state": model.state_dict(),',
              '        "optimizer_state": optimizer.state_dict(),',
              '        "best_metric": best_metric,',
              '    }, path)'
            ].join('\n')
          },
          {
            type: 'points',
            title: 'Stability Controls',
            items: [
              'Always clip gradients (`torch.nn.utils.clip_grad_norm_`) when training recurrent decoders or GAN discriminators.',
              'Save optimizer state alongside model weights so interrupted Kaggle/cluster runs resume smoothly.',
              'Log config YAML and random seeds into W&B/MLflow on run start, not after completion.'
            ]
          }
        ]
      },
      {
        id: 'vision-face-pad',
        title: 'Face Verification & Passive PAD',
        summary: 'Combining quality gates, MTCNN alignment, FaceNet cosine similarity, and MobileNetV3 PAD.',
        details: [
          {
            type: 'table',
            title: 'Reason-Coded Decision Matrix',
            headers: ['Stage', 'Check', 'Failure Reason Code', 'Action'],
            rows: [
              ['01 Quality Gate', 'Sharpness / exposure / single face', 'ERR_LOW_QUALITY / ERR_NO_FACE', 'Reject before embedding'],
              ['02 Passive PAD', 'MobileNetV3 spoof probability', 'ERR_PAD_SUSPECT', 'Block spoof attempt'],
              ['03 Verification', 'FaceNet cosine >= locked threshold', 'MATCH_CONFIRMED / ERR_MISMATCH', 'Emit signed decision']
            ]
          }
        ]
      },
      {
        id: 'nmt-seq2seq',
        title: 'Seq2Seq, Attention & BPE',
        summary: 'Handling variable-length sequences, dynamic padding, label smoothing, and BLEU.',
        details: [
          {
            type: 'points',
            title: 'Sequence Modeling Notes',
            items: [
              'Mask `<pad>` positions before computing Attention weights (`scores.masked_fill(mask == 0, -1e9)`).',
              'Use `BPE` subword tokenization to avoid `<unk>` bottlenecks across English-Vietnamese pairs.',
              'Dynamic padding per length-bucketed batch cuts memory waste significantly compared to global `max_len` padding.',
              'Pair `label smoothing` with `BLEU` validation tracking to curb overconfident token predictions.'
            ]
          }
        ]
      }
    ]
  },

  {
    id: 'mlops-serving',
    title: 'MLOps & Serving',
    icon: 'workflow',
    source: 'notes/mlops_serving.md',
    description: 'Artifact checksums, fail-closed FastAPI readiness, drift monitoring, and CI gates.',
    topics: [
      {
        id: 'mlflow-registry',
        title: 'Experiment Tracking & Checksummed Artifacts',
        summary: 'Promoting verified model bundles instead of copying ad-hoc pickle files.',
        details: [
          {
            type: 'text',
            content: [
              'Training a strong model is half the lifecycle; promoting it safely requires immutable metadata: code commit SHA, feature schema version, calibrated threshold, and file checksums.',
              'Storing SHA-256 digests in a release manifest guarantees serving containers never load half-written or mismatched artifacts.'
            ]
          },
          {
            type: 'code',
            language: 'bash',
            title: 'Generate & verify artifact checksums',
            content: [
              '# Create manifest checksums during build',
              'sha256sum model.onnx calibrator.pkl thresholds.json > SHA256SUMS',
              '',
              '# Verify strictly in CI or container entrypoint',
              'sha256sum -c SHA256SUMS'
            ].join('\n')
          }
        ]
      },
      {
        id: 'fastapi-serving',
        title: 'Fail-Closed FastAPI Inference',
        summary: 'Separating liveness (/health) from artifact-verified readiness (/ready).',
        details: [
          {
            type: 'code',
            language: 'python',
            title: 'FastAPI readiness pattern',
            content: [
              'from fastapi import FastAPI, HTTPException',
              '',
              'app = FastAPI(title="Risk Scoring API")',
              'STATE = {"ready": False, "bundle_version": None}',
              '',
              '@app.get("/health")',
              'def health():',
              '    return {"status": "alive"}',
              '',
              '@app.get("/ready")',
              'def ready():',
              '    if not STATE["ready"]:',
              '        raise HTTPException(status_code=503, detail="Model bundle not verified")',
              '    return {"status": "ready", "version": STATE["bundle_version"]}'
            ].join('\n')
          }
        ]
      },
      {
        id: 'monitoring-ci',
        title: 'Drift Monitoring & CI Gates',
        summary: 'Privacy-safe score distribution tracking and automated Pytest checks.',
        details: [
          {
            type: 'points',
            title: 'Production Readiness Checklist',
            items: [
              'Log anonymized prediction scores, missingness rates, and decision reason counts rather than raw PII images or user text.',
              'Track Population Stability Index (PSI) across key numerical features and calibrated output probabilities.',
              'Gate pull requests with `Pytest` unit + API integration tests in `GitHub Actions` before building Docker images.'
            ]
          }
        ]
      }
    ]
  },

  {
    id: 'sql-data',
    title: 'SQL & Data Foundations',
    icon: 'database',
    source: 'notes/sql_data_quality.md',
    description: 'Analytical SQL window queries, RFM aggregations, and pipeline data quality checks.',
    topics: [
      {
        id: 'sql-rfm-quality',
        title: 'Analytical SQL, RFM & Quality Checks',
        summary: 'Time-safe RFM feature SQL pattern and essential data-contract assertions.',
        details: [
          {
            type: 'code',
            language: 'sql',
            title: 'Time-safe RFM aggregation in SQL',
            content: [
              'WITH eligible_invoices AS (',
              '    SELECT',
              '        customer_id,',
              '        invoice_no,',
              '        invoice_ts,',
              '        quantity * unit_price AS line_revenue',
              '    FROM retail_invoices',
              '    WHERE country = \'United Kingdom\'',
              '      AND customer_id IS NOT NULL',
              '      AND quantity > 0',
              '      AND unit_price > 0',
              '      AND invoice_ts < TIMESTAMP \'2011-09-01 00:00:00\'',
              ')',
              'SELECT',
              '    customer_id,',
              '    DATE_DIFF(\'day\', MAX(invoice_ts), TIMESTAMP \'2011-09-01 00:00:00\') AS recency_days,',
              '    COUNT(DISTINCT invoice_no) AS frequency,',
              '    SUM(line_revenue) AS monetary',
              'FROM eligible_invoices',
              'GROUP BY customer_id;'
            ].join('\n')
          },
          {
            type: 'points',
            title: 'Data Contract Assertions',
            items: [
              'Verify primary-key uniqueness and zero unexpected nulls before feature joins.',
              'Filter cancelled invoices (`quantity <= 0`) and invalid prices consistently across train and holdout snapshots.',
              'Log row counts retained after every cleaning rule so silent drops are caught immediately.'
            ]
          }
        ]
      }
    ]
  }
];
