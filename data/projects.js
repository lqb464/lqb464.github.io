/**
 * Selected Projects & Case Studies
 * ---------------------------------------------------------------------------
 * Edit or append project objects here. Each project automatically appears in
 * the Home preview, the Projects grid (#/projects), the sidebar quick links,
 * and renders a full case study page at #/projects/<slug>.
 */
window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};

window.PORTFOLIO_DATA.projects = [
  {
    slug: 'facekyc',
    title: 'FaceKYC: Face Verification & Passive PAD Pipeline',
    shortTitle: 'FaceKYC Pipeline',
    category: 'MLOps & CV',
    type: 'Computer Vision / MLOps',
    period: 'Jul - Aug 2026',
    cover: 'assets/project-facekyc.svg',
    summary:
      'Implemented a shared image-to-decision pipeline combining quality gates, MTCNN face detection, FaceNet cosine similarity, and MobileNetV3 passive PAD, packaged with checksum-validated bundles, FastAPI, Docker, Streamlit, and 32 tests.',
    highlights: ['97.83% Verification', '97.06% Passive PAD', '32 Unit/Int Tests'],
    tech: ['Python', 'PyTorch', 'MTCNN', 'FaceNet', 'MobileNetV3', 'FastAPI', 'Docker', 'Streamlit'],
    githubUrl: 'https://github.com/lqb464/FaceKYC',
    repoName: 'lqb464/FaceKYC',
    sections: [
      {
        id: 'overview',
        heading: 'Overview & System Goal',
        blocks: [
          {
            type: 'text',
            content: [
              'FaceKYC is an end-to-end research and serving pipeline for identity verification and passive Presentation Attack Detection (PAD). Instead of evaluating models in isolated notebooks, the same preprocessing, quality gates, and inference logic power offline evaluation, batch scoring, FastAPI endpoints, and a Streamlit review console.',
              'Every release packages model weights, versioned decision thresholds, and configuration manifests into a checksum-validated bundle so inference services fail closed if an artifact is missing or tampered with.'
            ]
          },
          {
            type: 'image',
            src: 'assets/project-facekyc.svg',
            alt: 'FaceKYC shared image-to-decision pipeline schematic'
          }
        ]
      },
      {
        id: 'architecture',
        heading: 'Image-to-Decision Architecture',
        blocks: [
          {
            type: 'flow',
            title: 'Shared Inference Path',
            steps: [
              'Ingest probe and reference images and validate basic format and image integrity.',
              'Run quality gates (exposure, blur, face detection confidence, single-face checks) to reject unusable inputs early with explicit reason codes.',
              'Detect and align facial regions with `MTCNN` before downstream feature extraction.',
              'Compute `FaceNet` embeddings and cosine similarity against a versioned verification threshold.',
              'Evaluate passive liveness via `MobileNetV3` PAD scoring to detect spoofed presentations.',
              'Emit a structured, reason-coded decision payload alongside privacy-safe telemetry.'
            ]
          },
          {
            type: 'points',
            title: 'Engineering & Production Safeguards',
            items: [
              'Fail-closed readiness probe: `/ready` stays unavailable unless bundle checksums, thresholds, and weights pass verification at startup.',
              'Shared inference contract guarantees parity across FastAPI online scoring, batch jobs, and the Streamlit review UI.',
              '32 unit and integration tests wired into GitHub Actions CI covering quality gates, bundle integrity, and API responses.'
            ]
          }
        ]
      },
      {
        id: 'results',
        heading: 'Holdout Evaluation & Artifacts',
        blocks: [
          {
            type: 'table',
            title: 'Locked-Holdout Summary',
            headers: ['Component', 'Method', 'Locked-Holdout Metric', 'Notes'],
            rows: [
              ['Face Verification', 'MTCNN + FaceNet Cosine', '97.83% accuracy', 'Evaluated with versioned threshold'],
              ['Passive PAD', 'MobileNetV3', '97.06% accuracy', 'Measured on synthetic PAD proxy'],
              ['Automated Suite', 'Pytest + CI', '32 tests passing', 'Unit & integration coverage']
            ]
          },
          {
            type: 'code',
            language: 'python',
            title: 'Checksum-verified bundle load pattern',
            content: [
              'import hashlib',
              'import json',
              'from pathlib import Path',
              '',
              'def load_verified_bundle(bundle_dir: Path) -> dict:',
              '    manifest = json.loads((bundle_dir / "manifest.json").read_text())',
              '    for filename, expected_sha256 in manifest["checksums"].items():',
              '        actual = hashlib.sha256((bundle_dir / filename).read_bytes()).hexdigest()',
              '        if actual != expected_sha256:',
              '            raise RuntimeError(f"Checksum mismatch for {filename}")',
              '    return manifest'
            ].join('\n')
          }
        ]
      }
    ]
  },

  {
    slug: 'fraudect',
    title: 'FrauDect: Fraud-Risk Scoring & Review Prioritization',
    shortTitle: 'FrauDect Scoring',
    category: 'Data Science & ML',
    type: 'Tabular ML / MLOps',
    period: 'Jan - Apr 2025',
    cover: 'assets/project-fraudect.svg',
    summary:
      'Built a temporal evaluation protocol across ~1.85M synthetic transactions, locked an unweighted XGBoost model with isotonic calibration and a 0.02 review threshold, and integrated MLflow registry, FastAPI scoring, and drift monitoring.',
    highlights: ['AP 0.826', '92.54% Recall', '89.88% @ 1% Budget'],
    tech: ['Python', 'XGBoost', 'Isotonic Calibration', 'SHAP', 'MLflow', 'FastAPI', 'Streamlit'],
    githubUrl: 'https://github.com/lqb464/Fraudect',
    repoName: 'lqb464/Fraudect',
    sections: [
      {
        id: 'protocol',
        heading: 'Temporal & Leakage-Aware Protocol',
        blocks: [
          {
            type: 'text',
            content: [
              'Fraud patterns drift over time, so random K-fold splits leak future behavior into training folds and inflate offline metrics. FrauDect enforces strict chronological splitting across ~1.85M synthetic transactions, reserving 555,719 future transactions as a locked final holdout.',
              'Seven candidate models were benchmarked on temporal validation splits before locking the winning unweighted `XGBoost` model, isotonic probability calibrator, and manual-review operating threshold (`0.02`) prior to touching the holdout set.'
            ]
          },
          {
            type: 'image',
            src: 'assets/project-fraudect.svg',
            alt: 'FrauDect temporal split and calibrated precision-recall schematic'
          }
        ]
      },
      {
        id: 'calibration',
        heading: 'Calibration & Review Budget Optimization',
        blocks: [
          {
            type: 'points',
            title: 'Decision-Support Design',
            items: [
              'Isotonic calibration aligns predicted risk scores with empirical fraud rates for cost-sensitive decisioning.',
              'Threshold tuning maps operational capacity constraints (1% manual-review queue budget) directly to fraud capture rate.',
              'SHAP explanations surface top risk contributors per transaction to assist human fraud analysts.'
            ]
          },
          {
            type: 'table',
            title: 'Locked Holdout Performance (555,719 Transactions)',
            headers: ['Metric', 'Locked Holdout Result', 'Operational Meaning'],
            rows: [
              ['Average Precision (PR-AUC)', '0.826', 'Strong ranking under severe class imbalance'],
              ['Recall at Locked Threshold (0.02)', '92.54%', 'High capture at calibrated risk cutoff'],
              ['Fraud Capture @ 1% Review Budget', '89.88%', 'Nearly 90% of fraud surfaced in top 1% queue']
            ]
          }
        ]
      },
      {
        id: 'mlops',
        heading: 'MLflow Registry, Serving & Monitoring',
        blocks: [
          {
            type: 'flow',
            title: 'Promotion & Serving Lifecycle',
            steps: [
              'Log parameters, temporal validation curves, calibration diagnostics, and artifacts to `MLflow`.',
              'Promote candidate model versions with checksum verification before serving.',
              'Expose low-latency scoring endpoints via `FastAPI` and an analyst triage dashboard in `Streamlit`.',
              'Run batch monitoring checks to detect feature and score drift over incoming transaction windows.'
            ]
          }
        ]
      }
    ]
  },

  {
    slug: 'clustomer',
    title: 'Clustomer: Customer Segmentation for CRM Decision Support',
    shortTitle: 'Clustomer RFM',
    category: 'Data Science & ML',
    type: 'Unsupervised ML / Analytics',
    period: 'Apr - Jun 2025',
    cover: 'assets/project-clustomer.svg',
    summary:
      'Cleaned 525K invoice lines into 3,969 eligible UK customers, engineered time-safe RFM features, compared four clustering families against a rule-based baseline, and flagged the 5% most uncertain boundary assignments for CRM review.',
    highlights: ['3,969 Customers', 'Silhouette 0.337', 'Future-Rev eta^2 0.200'],
    tech: ['Python', 'RFM', 'KMeans', 'GMM', 'Agglomerative', 'DBSCAN', 'Temporal Holdout'],
    githubUrl: 'https://github.com/lqb464/Clustomer',
    repoName: 'lqb464/Clustomer',
    sections: [
      {
        id: 'framing',
        heading: 'Problem Framing & Time-Safe RFM',
        blocks: [
          {
            type: 'text',
            content: [
              'Customer segmentation often fails in practice when clusters look clean on historical snapshots but fail to separate future purchasing behavior. Clustomer processes 525K raw invoice lines into 3,969 eligible UK customers using a strict cutoff date so features reflect only past behavior while holdout outcomes measure future revenue.',
              'Four clustering families (`KMeans`, `GMM`, `Agglomerative Clustering`, and `DBSCAN`) were systematically compared against a classic rule-based RFM baseline.'
            ]
          },
          {
            type: 'image',
            src: 'assets/project-clustomer.svg',
            alt: 'Clustomer five-segment RFM clustering and boundary uncertainty map'
          }
        ]
      },
      {
        id: 'validation',
        heading: 'Segment Selection & Uncertainty Flagging',
        blocks: [
          {
            type: 'table',
            title: 'Locked 5-Segment KMeans Outcome',
            headers: ['Evaluation Dimension', 'Result', 'Why It Matters'],
            rows: [
              ['Holdout Silhouette Score', '0.337', 'Balanced cluster separation on unseen window'],
              ['Future-Revenue Effect Size (eta^2)', '0.200', 'Segments explain 20% variance in future spend'],
              ['Minimum Segment Share', '7.26%', 'Every segment stays actionable for CRM campaigns'],
              ['Boundary Uncertainty Policy', 'Top 5% flagged', 'Ambiguous customers routed for analyst review']
            ]
          },
          {
            type: 'points',
            title: 'Key Takeaways',
            items: [
              'Validating clusters against future revenue prevents overfitting to noisy historical spikes.',
              'Flagging the 5% most uncertain centroid assignments avoids brittle automated CRM actions near cluster boundaries.'
            ]
          }
        ]
      }
    ]
  },

  {
    slug: 'sketch2image',
    title: 'Sketch2Image: Pix2Pix Sketch-to-Image Baseline',
    shortTitle: 'Sketch2Image Pix2Pix',
    category: 'Deep Learning',
    type: 'Deep Learning / Computer Vision',
    period: 'Apr - Jun 2026',
    cover: 'assets/project-sketch2image.svg',
    summary:
      'Prepared a reproducible Kaggle baseline workflow for paired sketch-to-image translation across Facades, Edges2Shoes, and CUFS with per-dataset YAML configuration, random-seed handling, and standardized Weights & Biases tracking.',
    highlights: ['Facades · Edges2Shoes · CUFS', 'YAML Configs', 'W&B Tracking'],
    tech: ['Python', 'PyTorch', 'Pix2Pix', 'Kaggle', 'Weights & Biases', 'YAML'],
    githubUrl: 'https://github.com/lqb464/Sketch2Image',
    repoName: 'lqb464/Sketch2Image',
    sections: [
      {
        id: 'workflow',
        heading: 'Reproducible Paired Translation Workflow',
        blocks: [
          {
            type: 'text',
            content: [
              'Multi-dataset deep learning projects quickly become fragile when paths, preprocessing flags, and hyperparameters are hardcoded inside training notebooks. Sketch2Image establishes a reproducible Pix2Pix baseline workflow across three distinct paired datasets: `Facades`, `Edges2Shoes`, and `CUFS`.',
              'Each dataset uses an explicit `YAML` configuration paired with deterministic random-seed handling so team members can reproduce runs cleanly on Kaggle GPUs.'
            ]
          },
          {
            type: 'image',
            src: 'assets/project-sketch2image.svg',
            alt: 'Sketch2Image U-Net and PatchGAN workflow schematic'
          }
        ]
      },
      {
        id: 'engineering',
        heading: 'Experiment Standardization',
        blocks: [
          {
            type: 'points',
            title: 'Team Workflow Contributions',
            items: [
              'Designed per-dataset YAML schemas separating model hyperparameters, data roots, and image resolution settings.',
              'Standardized experiment naming conventions, checkpoint/result directory layouts, and Weights & Biases logging.',
              'Authored clear training and evaluation documentation so teammates could launch and compare runs consistently.'
            ]
          },
          {
            type: 'code',
            language: 'yaml',
            title: 'Per-dataset YAML configuration pattern',
            content: [
              'experiment:',
              '  name: pix2pix_cufs_baseline',
              '  seed: 42',
              'dataset:',
              '  name: cufs',
              '  image_size: 256',
              '  paired_mode: A_to_B',
              'training:',
              '  epochs: 200',
              '  batch_size: 8',
              '  lr: 0.0002',
              '  lambda_l1: 100.0',
              'tracking:',
              '  wandb_project: sketch2image'
            ].join('\n')
          }
        ]
      }
    ]
  },

  {
    slug: 'en-vi-nmt',
    title: 'English-Vietnamese Neural Machine Translation from Scratch',
    shortTitle: 'En-Vi NMT Scratch',
    category: 'Deep Learning',
    type: 'Deep Learning / NLP',
    period: 'Apr - Jun 2026',
    cover: 'assets/project-nmt.svg',
    summary:
      'Co-developed an IWSLT 2015 translation system implementing low-level PyTorch tensor modules for embeddings and recurrent gates, BPE tokenization, dynamic padding, label smoothing, checkpoint resume, and BLEU evaluation (23 core commits).',
    highlights: ['133K Train Pairs', 'Custom PyTorch Gates', '23 Core Commits'],
    tech: ['Python', 'PyTorch', 'Seq2Seq', 'RNN/GRU/LSTM', 'Attention', 'BPE', 'Weights & Biases'],
    githubUrl: 'https://github.com/HoangVo-Prog/machine-translation-from-scratch',
    repoName: 'HoangVo-Prog/machine-translation-from-scratch',
    sections: [
      {
        id: 'architecture',
        heading: 'From-Scratch PyTorch Sequence Modules',
        blocks: [
          {
            type: 'text',
            content: [
              'As a core contributor to the model and training pipeline (23 commits to the default branch), I implemented low-level PyTorch tensor modules for token embeddings and recurrent gates (`RNN`, `GRU`, `LSTM`) alongside Attention-based sequence decoding rather than treating sequence layers as opaque black boxes.',
              'Special attention went into variable-length sequence masking and batch handling so padding tokens never corrupt recurrent hidden states or attention distributions.'
            ]
          },
          {
            type: 'image',
            src: 'assets/project-nmt.svg',
            alt: 'English-Vietnamese NMT attention alignment and training pipeline schematic'
          }
        ]
      },
      {
        id: 'training',
        heading: 'Training Pipeline & Stabilization',
        blocks: [
          {
            type: 'flow',
            title: 'IWSLT 2015 Training Stack (~133K Train / 1.3K Val)',
            steps: [
              'Subword segmentation with `BPE` to handle rare vocabulary and Vietnamese/English morphology cleanly.',
              'Dynamic batch padding sorted by sequence length to reduce wasted compute.',
              'Cross-entropy with `label smoothing` and gradient clipping for stable recurrent optimization.',
              'Early stopping, deterministic checkpoint resume, `Weights & Biases` telemetry, and corpus `BLEU` evaluation.'
            ]
          }
        ]
      }
    ]
  }
];
