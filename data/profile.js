/**
 * Profile, Education, Skills, Recognition & Resume Hub Data
 * ---------------------------------------------------------------------------
 * Edit this file to customize personal bio, contact info, credentials, and CVs.
 * All relative links work cleanly from index.html both locally and when
 * deployed to GitHub Pages (lqb464.github.io).
 */
window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};

window.PORTFOLIO_DATA.profile = {
  handle: 'lqb464',
  brand: 'lqb464.portfolio',
  version: 'ml_systems / v1.0',
  name: 'Luong Quoc Binh',
  role: 'Data Science Student · AI/ML · Data Scientist · ML Engineer',
  motto: 'DATA -> INTELLIGENCE -> SYSTEMS',
  location: 'Ho Chi Minh City, Vietnam',
  email: 'lqb464@gmail.com',
  phone: '(+84) 902 247 505',
  github: 'https://github.com/lqb464',
  repoUrl: 'https://github.com/lqb464/lqb464.github.io',
  avatar: 'assets/avatar.svg',
  // Template status badge shown in the sidebar footer (edit freely)
  statusText: 'open_to_ai_ml_internships',
  templateNotice: 'Sample portfolio template built for Luong Quoc Binh. Edit files in data/ to customize before deploying.',

  bio: [
    'I am a Data Science undergraduate at the University of Science, Vietnam National University Ho Chi Minh City (HCMUS) with a GPA of 3.78/4.0, focused on turning data into reliable decision support and building practical systems across Data Science, Machine Learning, Deep Learning, and Applied AI.',
    'My hands-on experience spans academic and personal projects in fraud-risk scoring, customer segmentation, face verification & passive PAD, sketch-to-image generation, and neural machine translation, with an emphasis on leakage-aware evaluation, probability calibration, interpretability, and reproducible ML pipelines.'
  ],

  journey: [
    { step: '01', label: 'Data', detail: 'Raw logs, tabular records, text & vision corpora' },
    { step: '02', label: 'EDA & Features', detail: 'Leakage-safe transformations & validation splits' },
    { step: '03', label: 'ML / Deep Learning', detail: 'XGBoost, clustering, PyTorch vision & Seq2Seq' },
    { step: '04', label: 'Evaluation & MLOps', detail: 'Calibration, SHAP, MLflow & checksummed bundles' },
    { step: '05', label: 'Usable Systems', detail: 'FastAPI inference, Docker & decision-support UIs' }
  ],

  focusAreas: [
    {
      title: 'Data Science & ML',
      summary: 'Turning data into reliable decision support through sound problem framing and careful evaluation.',
      items: [
        'Predictive Modeling & Risk Scoring',
        'Customer Segmentation (RFM & Clustering)',
        'Temporal & Leakage-Aware Validation',
        'Probability Calibration & Threshold Tuning',
        'SHAP Interpretability & Error Analysis'
      ]
    },
    {
      title: 'Deep Learning & AI',
      summary: 'Building and implementing neural models across computer vision and language tasks.',
      items: [
        'PyTorch Low-Level Modules & Training Pipelines',
        'Face Verification & Passive PAD (MTCNN, FaceNet, MobileNetV3)',
        'Image-to-Image Translation (Pix2Pix / cGAN)',
        'Neural Machine Translation (Seq2Seq, GRU/LSTM, Attention)',
        'BPE Tokenization & Reproducible Experimentation'
      ]
    },
    {
      title: 'MLOps & Applied Systems',
      summary: 'Packaging models into reproducible, testable, and usable data products.',
      items: [
        'Experiment Tracking & Registry (MLflow, W&B)',
        'Checksum-Verified Artifact Versioning',
        'Fail-Closed FastAPI & Batch Inference',
        'Privacy-Safe Data & Drift Monitoring',
        'Docker, Pytest & GitHub Actions CI'
      ]
    }
  ],

  education: {
    school: 'University of Science - VNUHCM',
    degree: 'Bachelor of Data Science',
    period: 'Expected June 2027',
    gpa: '3.78 / 4.0 (3.776 / 4.0)',
    coursework: [
      'Machine Learning',
      'Data Mining',
      'Statistical Inference',
      'Probability',
      'Optimization',
      'Linear Algebra',
      'Data Structures & Algorithms'
    ],
    transcriptUrl: './Achievement/Transcript_DataScience_LuongQuocBinh.pdf',
    transcriptLocal: './Achievement/Transcript_DataScience_LuongQuocBinh.pdf',
    certificates: [
      {
        title: 'VSTEP B2 English Certificate',
        issuer: 'Upper-Intermediate',
        detail: 'Able to read technical documentation and communicate in project environments.',
        url: './Achievement/Certificate_EnglishVstepB2_LuongQuocBinh.pdf',
        localUrl: './Achievement/Certificate_EnglishVstepB2_LuongQuocBinh.pdf'
      },
      {
        title: 'Academic Transcript (Data Science)',
        issuer: 'HCMUS - VNUHCM',
        detail: 'Cumulative GPA 3.776 / 4.0 across core mathematics, statistics, and CS/ML coursework.',
        url: './Achievement/Transcript_DataScience_LuongQuocBinh.pdf',
        localUrl: './Achievement/Transcript_DataScience_LuongQuocBinh.pdf'
      }
    ]
  },

  skills: [
    {
      label: 'Programming',
      items: ['Python', 'SQL', 'YAML', 'Bash', 'Makefile']
    },
    {
      label: 'Data Science & ML',
      items: [
        'Pandas', 'NumPy', 'SciPy', 'Statsmodels', 'Scikit-Learn',
        'XGBoost', 'Random Forest', 'KMeans', 'GMM', 'DBSCAN',
        'SHAP', 'RFM Analysis', 'Temporal Validation', 'Isotonic Calibration'
      ]
    },
    {
      label: 'Deep Learning',
      items: [
        'PyTorch', 'Pix2Pix', 'Seq2Seq', 'RNN / GRU / LSTM',
        'Attention', 'BPE', 'MTCNN', 'FaceNet', 'MobileNetV3'
      ]
    },
    {
      label: 'MLOps & Tooling',
      items: [
        'MLflow', 'Weights & Biases', 'FastAPI', 'Docker',
        'Streamlit', 'GitHub Actions', 'Pytest', 'Git', 'Kaggle'
      ]
    },
    {
      label: 'Visualization',
      items: ['Matplotlib', 'Seaborn', 'Plotly']
    }
  ],

  recognition: [
    {
      title: 'SCUDEM IX 2024',
      result: 'Meritorious Award (Top Tier)',
      date: 'Dec 2024',
      detail: 'Modeled long-term cadmium bioaccumulation in human organs with differential equations (Topic A); earned Meritorious distinction among 52 global teams in the SIMIODE International Challenge.',
      url: './Achievement/Award_ScudemIX_LuongQuocBinh.pdf',
      localUrl: './Achievement/Award_ScudemIX_LuongQuocBinh.pdf'
    },
    {
      title: 'Student of 5 Merits',
      result: 'University Honor',
      date: 'Academic Recognition',
      detail: 'Recognized for balanced academic performance, ethics, research engagement, physical fitness, and community integration.',
      url: './Achievement/Award_StudentOf5Merits_LuongQuocBinh.pdf',
      localUrl: './Achievement/Award_StudentOf5Merits_LuongQuocBinh.pdf'
    },
    {
      title: 'Green Summer Volunteer Campaign',
      result: 'Volunteer Certificate',
      date: 'Community Contribution',
      detail: 'Participated in community outreach and teamwork initiatives during the annual Green Summer campaign.',
      url: './Achievement/Award_VolunteerGreenSummer_LuongQuocBinh.pdf',
      localUrl: './Achievement/Award_VolunteerGreenSummer_LuongQuocBinh.pdf'
    },
    {
      title: 'VSTEP B2 English Proficiency',
      result: 'Certified B2',
      date: 'Language Credential',
      detail: 'Upper-intermediate English proficiency for reading technical research, documentation, and collaborating in engineering teams.',
      url: './Achievement/Certificate_EnglishVstepB2_LuongQuocBinh.pdf',
      localUrl: './Achievement/Certificate_EnglishVstepB2_LuongQuocBinh.pdf'
    }
  ],

  resumes: [
    {
      id: 'data-scientist',
      role: 'Data Scientist',
      tagline: 'Exploratory analysis, predictive modeling, segmentation & leakage-aware evaluation',
      localFile: './CV/CV_DataScientist_LuongQuocBinh.html',
      githubUrl: 'https://github.com/lqb464/lqb464.github.io/blob/main/CV/CV_DataScientist_LuongQuocBinh.html',
      summary: 'Data Science undergraduate with hands-on project experience in exploratory data analysis, predictive modeling and customer segmentation. Skilled in Python, SQL, feature engineering and rigorous model evaluation, including leakage-aware and time-based validation, and translating results into decision-support tools.',
      coreSkills: [
        'EDA, Feature Engineering, Temporal Validation, Cross-Validation, Error Analysis, RFM Analysis',
        'Regression, Classification, Clustering, XGBoost, Random Forest, KMeans, GMM, DBSCAN, SHAP',
        'MLflow, Probability Calibration, Threshold Tuning, FastAPI, Docker, Pytest'
      ],
      selectedProjects: [
        {
          name: 'Clustomer - Customer Segmentation for CRM Decision Support',
          period: 'Apr - Jun 2025',
          metric: 'Holdout silhouette 0.337 · Future-revenue eta^2 0.200 · 3,969 UK customers',
          slug: 'clustomer'
        },
        {
          name: 'FrauDect - Fraud-Risk Scoring & Review Prioritization',
          period: 'Jan - Apr 2025',
          metric: 'Holdout AP 0.826 · 92.54% recall · 89.88% fraud captured at 1% budget',
          slug: 'fraudect'
        }
      ]
    },
    {
      id: 'ml-engineer',
      role: 'Machine Learning Engineer',
      tagline: 'Reproducible ML pipelines, FastAPI inference, artifact validation & monitoring',
      localFile: './CV/CV_MLEngineer_LuongQuocBinh.html',
      githubUrl: 'https://github.com/lqb464/lqb464.github.io/blob/main/CV/CV_MLEngineer_LuongQuocBinh.html',
      summary: 'Data Science undergraduate with hands-on experience implementing PyTorch model components and building reproducible ML pipelines for computer vision and structured data. Focused on model evaluation, API-based inference, artifact validation and experiment tracking.',
      coreSkills: [
        'PyTorch, Seq2Seq, RNN, GRU, LSTM, Attention, MTCNN, FaceNet, MobileNetV3',
        'FastAPI, Docker, MLflow, Model Registry, Artifact Versioning, Batch Inference, Monitoring',
        'GitHub Actions, Streamlit, Pytest, scikit-learn, XGBoost, Pandas, SQL'
      ],
      selectedProjects: [
        {
          name: 'FaceKYC - Face Verification and Passive PAD Research Pipeline',
          period: 'Jul - Aug 2026',
          metric: '97.83% face verification · 97.06% passive PAD proxy · 32 unit/integration tests',
          slug: 'facekyc'
        },
        {
          name: 'Fraudect - Fraud-Risk Scoring and Review Prioritization',
          period: '2026',
          metric: 'MLflow registry · checksum-verified promotion · FastAPI scoring & drift monitoring',
          slug: 'fraudect'
        }
      ]
    },
    {
      id: 'ai-engineer',
      role: 'AI Engineer',
      tagline: 'Deep learning workflows across computer vision & neural machine translation',
      localFile: './CV/CV_AIEngineer_LuongQuocBinh.html',
      githubUrl: 'https://github.com/lqb464/lqb464.github.io/blob/main/CV/CV_AIEngineer_LuongQuocBinh.html',
      summary: 'Data Science undergraduate graduating in June 2027 with hands-on experience supporting reproducible deep-learning workflows for sketch-to-image generation and neural machine translation. Skilled in Python, PyTorch, data processing, model evaluation and experiment tracking; particularly interested in computer vision and applied AI products.',
      coreSkills: [
        'Computer Vision, Natural Language Processing, Image-to-Image Translation, Neural Machine Translation',
        'PyTorch, Pix2Pix, Seq2Seq, RNN, GRU, LSTM, Attention',
        'BPE Tokenization, Kaggle, Weights & Biases, YAML, Reproducible Experiment Design'
      ],
      selectedProjects: [
        {
          name: 'Sketch2Image - Pix2Pix Sketch-to-Image Project',
          period: 'Apr - Jun 2026',
          metric: 'Facades, Edges2Shoes & CUFS · per-dataset YAML configs · W&B experiment tracking',
          slug: 'sketch2image'
        },
        {
          name: 'English-Vietnamese Neural Machine Translation from Scratch',
          period: 'Apr - Jun 2026',
          metric: 'IWSLT 2015 ~133K/1.3K pairs · low-level PyTorch gates · 23 core commits',
          slug: 'en-vi-nmt'
        }
      ]
    }
  ]
};
