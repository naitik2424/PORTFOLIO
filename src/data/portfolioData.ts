import { PortfolioData } from '../types/portfolio';

/**
 * Centralized Portfolio Configuration
 * -----------------------------------
 * Edit this file to update identity details, contact/resume configuration,
 * skills, internship experience, projects, case studies, achievements,
 * education, and certifications without touching UI components.
 */
export const portfolioData: PortfolioData = {
  identity: {
    name: 'Naitik Kumar',
    role: 'AI/ML Engineer & Software Developer',
    positioning: [
      'AI/ML Engineer',
      'AI Engineering',
      'Software Development',
      'Intelligent Systems',
    ],
    location: 'Greater Noida, Uttar Pradesh, India',
    degreeShort: 'B.Tech CSE (AI & ML)',
    university: 'IILM University, Greater Noida',
    duration: '2024–2028 (Expected)',
    cgpa: '8.6',
    heroHeadline: 'Engineering Intelligence. Building What Matters.',
    heroSubheading:
      "Hi, I'm Naitik Kumar. I build AI-powered applications, intelligent systems, and software that solve real-world problems.",
    bioParagraphs: [
      'I am a Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning, passionate about building intelligent applications and practical software solutions.',
      'My interests span Machine Learning, Deep Learning, Generative AI, LLM-based systems, AI agents, backend development, and software engineering.',
      'I enjoy exploring emerging technologies and transforming ideas into working applications.',
    ],
    focusPillars: [
      {
        title: 'Edge AI & Inference Systems',
        detail:
          'Designing low-latency ONNX Runtime pipelines and lightweight vision architectures that run locally on CPU hardware.',
      },
      {
        title: 'ML + Constraint Optimization',
        detail:
          'Pairing predictive Scikit-Learn pipelines with Google OR-Tools CP-SAT solvers to turn risk forecasts into conflict-free schedules.',
      },
      {
        title: 'Local LLMs & Agent Tooling',
        detail:
          'Integrating local models via Ollama and the OpenAI Python SDK with streaming responses, semantic search, and structured function calling.',
      },
      {
        title: 'Full-Stack & Offline Android',
        detail:
          'Shipping reliable REST backends (FastAPI, Express.js, Spring Boot), React interfaces, and offline-first Kotlin Jetpack Compose apps.',
      },
    ],
  },

  socialProfiles: [
    {
      id: 'github',
      name: 'GitHub',
      handle: '@naitik2424',
      url: 'https://github.com/naitik2424',
      description: 'Open-source repositories, ML pipelines, and full-stack systems.',
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      handle: 'naitik-kumar-aimlengineer',
      url: 'https://www.linkedin.com/in/naitik-kumar-aimlengineer/',
      description: 'Engineering background, internship updates, and professional network.',
    },
    {
      id: 'leetcode',
      name: 'LeetCode',
      handle: 'Naitikkumar7089',
      url: 'https://leetcode.com/u/Naitikkumar7089/',
      description: 'Data structures, algorithms, and Java problem-solving practice.',
    },
  ],

  otherRepositories: [
    {
      name: 'Weather Forecast Application',
      description: 'Weather forecasting application repository on GitHub.',
      url: 'https://github.com/naitik2424/weather_forcast_application',
    },
    {
      name: 'Smart Exam Cheating Detection',
      description: 'MariaDB relational SQL query pipeline for detecting suspicious exam patterns.',
      url: 'https://github.com/naitik2424/Smart-exam-cheating-detection',
    },
    {
      name: 'Sports Data Engineering Pipeline',
      description: 'Python data engineering ETL workflow repository.',
      url: 'https://github.com/naitik2424/sports-data-engineering-pipeline',
    },
  ],

  /**
   * Resume Configuration
   * Place your verified PDF at `public/resume.pdf` and set `pdfUrl: '/resume.pdf'`
   * to enable one-click downloads across the portfolio.
   */
  resumeConfig: {
    pdfUrl: null,
    lastUpdatedLabel: 'Configure public/resume.pdf to activate download',
    unavailableMessage:
      'Resume PDF is not attached yet. Drop a verified PDF at public/resume.pdf and update resumeConfig.pdfUrl in src/data/portfolioData.ts.',
  },

  /**
   * Editable Contact Configuration
   * Set `email` (e.g. 'you@domain.com') and/or `formEndpoint` (e.g. Formspree URL)
   * when ready to activate direct email or form submissions.
   */
  contactConfig: {
    email: null,
    formEndpoint: null,
    availabilityNote:
      'Open to AI/ML Engineering, Software Development, and Research Internships.',
    preferredChannelsNote:
      'Direct email and contact form delivery are intentionally left unconfigured until verified. Connect via LinkedIn, GitHub, or configure contactConfig in src/data/portfolioData.ts.',
  },

  skills: [
    {
      id: 'languages',
      title: 'Programming Languages',
      eyebrow: '01 / CORE LANGUAGES',
      description: 'Strongly typed and scripting languages used across DSA, backends, ML, and mobile.',
      skills: ['Java', 'Python', 'Kotlin', 'C', 'JavaScript', 'SQL'],
    },
    {
      id: 'ai-ml',
      title: 'AI and Machine Learning',
      eyebrow: '02 / MACHINE LEARNING',
      description: 'Classical ML, feature engineering, NLP, and computer vision foundations.',
      skills: [
        'Machine Learning',
        'Scikit-learn',
        'Pandas',
        'NumPy',
        'Natural Language Processing',
        'Deep Learning fundamentals',
        'CNN',
        'Transfer Learning',
        'Computer Vision',
      ],
    },
    {
      id: 'genai',
      title: 'Generative AI and AI Engineering',
      eyebrow: '03 / GENAI & AGENTS',
      description: 'Local LLM integration, structured tool calling, and semantic retrieval workflows.',
      skills: [
        'LLMs',
        'Prompt Engineering',
        'Ollama',
        'Local LLM Integration',
        'Function Calling',
        'AI Agent Workflows',
        'Embeddings',
        'Semantic Search',
        'RAG concepts',
      ],
    },
    {
      id: 'frontend',
      title: 'Frontend',
      eyebrow: '04 / WEB INTERFACES',
      description: 'Component-driven interfaces and responsive styling systems.',
      skills: ['React', 'HTML', 'CSS', 'Tailwind CSS'],
    },
    {
      id: 'backend',
      title: 'Backend',
      eyebrow: '05 / SERVICES & APIS',
      description: 'RESTful services, inference APIs, and gateway architectures.',
      skills: ['Python', 'FastAPI', 'Node.js', 'Express.js', 'REST APIs', 'Java / Spring Boot'],
    },
    {
      id: 'android',
      title: 'Android Development',
      eyebrow: '06 / MOBILE SYSTEMS',
      description: 'Modern declarative Android UI and offline-first architecture.',
      skills: ['Kotlin', 'Jetpack Compose', 'MVVM'],
    },
    {
      id: 'databases',
      title: 'Databases',
      eyebrow: '07 / DATA PERSISTENCE',
      description: 'Embedded and relational database engines for audit trails and analytics.',
      skills: ['MySQL', 'MariaDB', 'SQLite'],
    },
    {
      id: 'tools',
      title: 'Tools and Technologies',
      eyebrow: '08 / TOOLING & RUNTIMES',
      description: 'Optimization solvers, vision/inference runtimes, containers, and developer workflows.',
      skills: [
        'Git',
        'GitHub',
        'Docker',
        'Postman',
        'Jupyter Notebook',
        'VS Code',
        'OR-Tools CP-SAT',
        'PyTorch',
        'OpenCV',
        'ONNX Runtime',
      ],
    },
  ],

  experience: [
    {
      id: 'codec-technologies-ai-intern',
      role: 'AI Intern',
      organization: 'Codec Technologies',
      duration: 'June 2026 – July 2026',
      summary:
        'Focused on Artificial Intelligence and Machine Learning development across Natural Language Processing, sentiment classification, and collaborative filtering recommendation systems using real-world datasets.',
      workAreas: [
        'Artificial Intelligence and Machine Learning development.',
        'Movie recommendation system modelling and evaluation.',
        'Natural Language Processing and text vectorization pipelines.',
        'Binary sentiment classification on large review corpora.',
        'Working with real-world datasets and standard Scikit-learn workflows.',
      ],
      associatedResults: [
        {
          label: 'Sentiment Classification',
          metric: '88.74% Accuracy',
          detail: 'Reported on the 50,000-review IMDb dataset using TF-IDF vectorization and Logistic Regression.',
        },
        {
          label: 'Movie Recommendation',
          metric: '0.9754 RMSE',
          detail: 'Reported evaluation score in collaborative filtering movie recommendation work on MovieLens.',
        },
      ],
      technologies: [
        'Python',
        'Scikit-learn',
        'TF-IDF',
        'Logistic Regression',
        'Natural Language Processing',
        'Pandas',
        'NumPy',
      ],
    },
  ],

  projects: [
    {
      slug: 'dr-screen',
      title: 'DR Screen',
      subtitle: 'Edge AI for Diabetic Retinopathy Screening',
      tier: 'flagship',
      category: 'Edge AI & Vision',
      statusLabel: 'Academic Screening Prototype • Live Web UI',
      shortDescription:
        'An offline-first Edge AI diabetic retinopathy screening platform classifying retinal fundus photographs across five ICDR severity stages on local CPU hardware via ONNX Runtime.',
      technologies: [
        'Python',
        'PyTorch',
        'CNN',
        'MobileNetV3-Small',
        'FastAPI',
        'React',
        'Tailwind CSS',
        'SQLite',
        'OpenCV',
        'Pillow',
        'ONNX Runtime',
      ],
      repoUrl: 'https://github.com/naitik2424/Edge-AI-for-Diabetic-Retinopathy-Screening',
      liveUrl: 'https://edge-ai-for-diabetic-retinopathy-sc.vercel.app/',
      screenshots: [],
      visualType: 'architecture-preview',
      highlightMetrics: [
        { label: 'Parameters', value: '1.52M' },
        { label: 'ONNX Artifact', value: '6.09 MB' },
        { label: 'Local CPU Inference', value: '~1.3 ms' },
        { label: 'API Latency', value: '2.5–23 ms' },
      ],
      caseStudy: {
        problemStatement:
          'Diabetic retinopathy screening in resource-constrained clinics often relies on cloud GPU APIs, introducing network dependency, patient data transmission concerns, and high deployment cost. The goal was to architect an academic screening prototype capable of running retinal fundus image preprocessing and 5-class inference locally on standard CPU hardware.',
        proposedSolution:
          'DR Screen combines a React 18 + Tailwind CSS frontend with a FastAPI microservice and an embedded SQLite audit store. Fundus images are validated, EXIF-transposed, resized to 224×224, ImageNet-normalized with Pillow/NumPy, and evaluated via a cached ONNX Runtime CPU session (`CPUExecutionProvider`, 4 intra-op threads, `ORT_ENABLE_ALL`) supporting both MobileNetV3-Small and CustomDRCNN architectures.',
        architectureSummary:
          'Decoupled client-server architecture designed for zero external cloud inference: the browser client communicates over REST JSON endpoints with FastAPI, which orchestrates Pillow preprocessing, cached ONNX Runtime inference, and SQLite persistence.',
        architectureNodes: [
          {
            id: 'client',
            label: 'React 18 + Tailwind UI',
            sublabel: '7 routes: Dashboard, New Screening, Result, History, Models',
            layer: 'Frontend',
          },
          {
            id: 'api',
            label: 'FastAPI REST Service',
            sublabel: '/api/predict, /history, /statistics, /model-info',
            layer: 'Backend API',
            accent: true,
          },
          {
            id: 'prep',
            label: 'Pillow + NumPy Pipeline',
            sublabel: 'RGB convert, 224×224 resize, ImageNet norm (NCHW)',
            layer: 'Preprocessing',
          },
          {
            id: 'onnx',
            label: 'ONNX Runtime (CPU)',
            sublabel: 'MobileNetV3-Small (1.52M params, 6.09 MB)',
            layer: 'Edge Inference',
            accent: true,
          },
          {
            id: 'db',
            label: 'SQLite Audit Store',
            sublabel: 'dr_screening.db — 5-class probabilities & latency logs',
            layer: 'Persistence',
          },
        ],
        architectureFlow: [
          'Fundus Upload (.jpg/.png)',
          'FastAPI /api/predict',
          'Pillow 224×224 RGB Tensor',
          'ONNX Runtime CPU Session',
          '5-Class Softmax + SQLite Log',
        ],
        developmentWorkflow: [
          'Structured dataset loader (`APTOSDataset`) with ImageNet normalization and training augmentations across 5 ICDR stages (No DR, Mild, Moderate, Severe, Proliferative).',
          'Implemented both `CustomDRCNN` (~2.55M params) and `MobileNetV3-Small` (~1.52M params) backbones in PyTorch with AdamW training and inverse class weighting.',
          'Built ONNX opset-18 export and dynamic QUInt8 quantization pipeline (`ml/export_onnx.py`) with CPU inference latency benchmarking.',
          'Developed FastAPI backend routes (`/api/health`, `/api/predict`, `/api/history`, `/api/statistics`, `/api/model-info`) backed by SQLAlchemy + SQLite.',
          'Created a 7-route React 18 + Vite + Tailwind CSS + Recharts screening dashboard and deployed the frontend interface on Vercel.',
        ],
        features: [
          {
            title: 'Retinal Fundus Upload & Validation',
            description: 'Accepts .jpg, .jpeg, and .png fundus scans up to 15 MB with image verification and EXIF orientation handling.',
            status: 'implemented',
          },
          {
            title: '5-Class ICDR Workflow',
            description: 'Outputs Softmax probability distributions across No DR, Mild DR, Moderate DR, Severe DR, and Proliferative DR.',
            status: 'prototype',
          },
          {
            title: 'Local CPU ONNX Inference',
            description: 'Cached `onnxruntime.InferenceSession` configured with `CPUExecutionProvider` and graph optimization enabled.',
            status: 'implemented',
          },
          {
            title: 'SQLite Screening History & Analytics',
            description: 'Persists screening metadata, severity distribution statistics, and per-prediction inference latency.',
            status: 'implemented',
          },
          {
            title: 'Model Info & Architecture Dashboard',
            description: 'Dedicated route surfacing registered model artifacts, parameter footprints, and benchmark specifications.',
            status: 'implemented',
          },
        ],
        benchmarks: [
          {
            label: 'MobileNetV3-Small Parameters',
            value: '1.52M',
            note: 'Compact backbone suited for CPU edge execution (vs 2.55M CustomDRCNN).',
          },
          {
            label: 'Exported ONNX Model Size',
            value: '6.09 MB',
            note: 'Lightweight artifact stored in artifacts/models/.',
          },
          {
            label: 'Reported Local CPU Inference',
            value: '~1.3 ms',
            note: 'Pure ONNX Runtime CPU kernel execution time for MobileNetV3-Small.',
          },
          {
            label: 'Reported End-to-End API Latency',
            value: '2.5–23 ms',
            note: 'Includes HTTP upload handling, Pillow preprocessing, inference, and SQLite write.',
          },
        ],
        caveatsAndScope: [
          'Un-fine-tuned Classification Head: The currently exported ONNX model artifact uses an ImageNet-pretrained MobileNetV3-Small backbone with an un-fine-tuned 5-class linear head, producing near-uniform confidence scores (~20–30%) until full GPU fine-tuning is completed.',
          'Academic Screening Prototype Only: Developed for educational and engineering research on the APTOS 2019 dataset. Do not treat predictions as clinically validated accuracy or diagnostic medical advice.',
        ],
      },
    },
    {
      slug: 'railsync-ai',
      title: 'RailSync AI',
      subtitle: 'Intelligent Railway Maintenance Coordination & Downtime Optimization',
      tier: 'featured',
      category: 'Optimization & ML',
      statusLabel: 'Full-Stack System • Verified on Synthetic Benchmark',
      shortDescription:
        'An operations platform combining Random Forest delay-risk prediction with Google OR-Tools CP-SAT constraint scheduling to coordinate multi-department railway track possessions.',
      technologies: [
        'Python',
        'Random Forest',
        'OR-Tools',
        'CP-SAT',
        'FastAPI',
        'React',
        'TypeScript',
        'Express.js',
        'Pytest',
        'Docker',
      ],
      repoUrl: 'https://github.com/naitik2424/railsync-ai',
      screenshots: [
        {
          src: '/images/projects/railsync/01-dashboard.png',
          alt: 'RailSync AI Executive Dashboard',
          caption: 'Executive dashboard displaying active tasks, downtime comparison, and department load.',
        },
        {
          src: '/images/projects/railsync/03-schedule-optimization.png',
          alt: 'RailSync AI CP-SAT Schedule Optimizer Gantt View',
          caption: 'OR-Tools CP-SAT coordinated schedule view showing bundled line block windows with zero violations.',
        },
        {
          src: '/images/projects/railsync/02-risk-predictions.png',
          alt: 'RailSync AI Maintenance Tasks and ML Risk Badges',
          caption: 'Multi-department work order roster enriched with Random Forest delay risk probabilities.',
        },
        {
          src: '/images/projects/railsync/05-what-if-simulation.png',
          alt: 'RailSync AI What-If Disruption Simulator',
          caption: 'Disruption sandbox recalculating ML delay risk and triggering CP-SAT re-scheduling.',
        },
        {
          src: '/images/projects/railsync/07-ml-model-health.png',
          alt: 'RailSync AI ML Model Health Dashboard',
          caption: 'Holdout test metrics, ROC-AUC, confusion matrix, and feature importance telemetry.',
        },
      ],
      visualType: 'screenshots',
      highlightMetrics: [
        { label: 'Synthetic Dataset', value: '1,600 rows' },
        { label: 'Solver Engine', value: 'CP-SAT' },
        { label: 'Automated Tests', value: '26 Passing' },
        { label: 'ML ROC-AUC', value: '0.7460' },
      ],
      caseStudy: {
        problemStatement:
          'Railway maintenance spans civil track teams, electrical catenary (OHE), signalling & telecommunications (S&T), and operations. When departments schedule track possessions in silos, commercial corridors face redundant closures and cascading delays when high-risk work overruns.',
        proposedSolution:
          'RailSync AI separates prediction from prescription: first, a leak-free Scikit-Learn Random Forest pipeline scores each task’s pre-execution delay probability using complexity, crew shortage ratio, equipment age, and weather. Next, a Google OR-Tools CP-SAT constraint programming solver schedules tasks across 30-minute discrete ticks—enforcing task precedence, single-machine non-overlap, crew exclusivity, and compatible task bundling.',
        architectureSummary:
          'Four-service containerized stack (Docker Compose): React 19 + TypeScript client -> Express.js + Zod + Prisma gateway (with JSON fallback if PostgreSQL is offline) -> FastAPI AI/ML & CP-SAT microservice -> trained Joblib model + Postgres persistence.',
        architectureNodes: [
          {
            id: 'react',
            label: 'React 19 + TypeScript UI',
            sublabel: 'Gantt scheduler, What-If simulator, Model Health',
            layer: 'Client Layer',
          },
          {
            id: 'gateway',
            label: 'Express + Zod + Prisma',
            sublabel: 'Schema validation, conflict alerts & JSON fallback',
            layer: 'Gateway (Port 5000)',
          },
          {
            id: 'ml',
            label: 'Random Forest Classifier',
            sublabel: 'Pre-work delay probability (ColumnTransformer)',
            layer: 'Prediction Engine',
            accent: true,
          },
          {
            id: 'cpsat',
            label: 'OR-Tools CP-SAT Solver',
            sublabel: 'Hard precedence, AddNoOverlap & window bundling',
            layer: 'Optimization Engine',
            accent: true,
          },
        ],
        architectureFlow: [
          'Pre-Work Task Parameters',
          'Random Forest Delay Risk',
          'CP-SAT Hard Constraints',
          'Bundled Track Possession Gantt',
        ],
        developmentWorkflow: [
          'Generated a 1,600-record synthetic maintenance dataset and 9 representative shift tasks grounded in railway maintenance rules.',
          'Trained a Random Forest Pipeline (`OneHotEncoder` + `StandardScaler`) strictly excluding post-work target-leakage columns.',
          'Formulated discrete scheduling over 48 half-hour ticks in Google OR-Tools CP-SAT with acyclic dependency checks and `AddNoOverlap` resource constraints.',
          'Built an Express.js + Zod + Prisma gateway alongside a FastAPI microservice and React 19 TypeScript command center.',
          'Added 16 Pytest tests, 10 Vitest gateway contract tests, Dockerfiles, and `backend/verify_metrics.py` for reproducible verification.',
        ],
        features: [
          {
            title: 'ML + Optimization Synergy',
            description:
              'Random Forest identifies delay-prone tasks before the shift begins; CP-SAT uses priority weights and structural constraints to pack compatible Track and OHE/S&T work into shared track windows.',
            status: 'implemented',
          },
          {
            title: 'Constraint-Safe CP-SAT Scheduling',
            description:
              'Enforces precedence (Sv >= Eu), exclusive specialized machinery, crew non-overlap, and shared-corridor safety compatibility.',
            status: 'implemented',
          },
          {
            title: 'What-If Disruption Sandbox',
            description:
              'Simulates crew deficits or machine breakdowns, recomputes ML delay probabilities, and regenerates the conflict-free schedule.',
            status: 'implemented',
          },
          {
            title: 'Containerized & Tested Architecture',
            description:
              'Includes Docker Compose orchestration for PostgreSQL, FastAPI, Express, and Nginx/React plus 26 automated backend/gateway tests.',
            status: 'implemented',
          },
        ],
        benchmarks: [
          {
            label: 'Synthetic Benchmark Window Hours',
            value: '31.5h → 26.5h (-15.9%)',
            note: 'Verified directly via `python backend/verify_metrics.py` on the 9 synthetic shift tasks (5.0h track window saved; 18.5h → 15.0h makespan).',
          },
          {
            label: 'Holdout ML Accuracy / ROC-AUC',
            value: '68.75% / 0.7460',
            note: 'Evaluated on 320 synthetic holdout records (vs 58.44% dummy baseline; F1: 0.7222).',
          },
          {
            label: 'Constraint Violations',
            value: '0 Violations',
            note: 'Zero precedence violations and zero machine/crew double-bookings in solver output.',
          },
          {
            label: 'Automated Test Suite',
            value: '26 Tests',
            note: '16 Pytest ML/API/solver tests + 10 Vitest Express gateway contract tests.',
          },
        ],
        caveatsAndScope: [
          'Synthetic Benchmark Data: All training (1,600 records) and shift schedule evaluations (9 tasks) use synthetic operational benchmark data, not live Indian Railways interlocking telemetry.',
          'Deterministic Solver Durations: CP-SAT schedules using planned durations while ML surfaces statistical delay risk; stochastic chance-constrained scheduling is a future extension.',
        ],
      },
    },
    {
      slug: 'itantra',
      title: 'iTantra',
      subtitle: 'Offline-First Android Multilingual Communication Application',
      tier: 'featured',
      category: 'Android & Systems',
      statusLabel: 'Active Engineering • Core Transport & Crypto Built',
      shortDescription:
        'An offline-first Kotlin + Jetpack Compose Android application exploring encrypted peer-to-peer text and voice communication over Bluetooth RFCOMM without cellular or internet connectivity.',
      technologies: [
        'Kotlin',
        'Android',
        'Jetpack Compose',
        'MVVM',
        'Bluetooth RFCOMM',
        'Wi-Fi',
        'Speech-to-Text',
        'Text-to-Speech',
        'AES-256-GCM',
        'PBKDF2',
      ],
      repoUrl: 'https://github.com/naitik2424/iTantra',
      screenshots: [],
      visualType: 'architecture-preview',
      highlightMetrics: [
        { label: 'Language Configs', value: '10 Indian' },
        { label: 'Encryption', value: 'AES-256-GCM' },
        { label: 'Key Derivation', value: 'PBKDF2' },
        { label: 'Transport', value: 'RFCOMM + Mesh' },
      ],
      caseStudy: {
        problemStatement:
          'During disaster response, rural transit, or cellular blackouts, conventional cloud messaging fails. iTantra explores how smartphones can exchange multilingual text and voice messages offline using local device radios and on-device speech models.',
        proposedSolution:
          'Built with Kotlin, Jetpack Compose, and MVVM, iTantra implements a framed Bluetooth RFCOMM transport layer (`CommunicationService`) with ACK/retry delivery, an AES-256-GCM + PBKDF2 room encryption module (`CryptoManager`), Sherpa-ONNX offline speech recognition/synthesis wrappers, and a unit-tested multi-hop relay protocol (`MeshRelay`).',
        architectureSummary:
          'Layered Android architecture separating Compose UI screens from `CommunicationService`, Bluetooth RFCOMM sockets, zero-trust `CryptoManager` room encryption, and `Sherpa-ONNX` on-device speech engines.',
        architectureNodes: [
          {
            id: 'ui',
            label: 'Jetpack Compose UI',
            sublabel: 'MainRadioScreen, ConnectDevice, RoomDialog, Settings',
            layer: 'Presentation (MVVM)',
          },
          {
            id: 'speech',
            label: 'Sherpa-ONNX Speech',
            sublabel: 'Offline Dolphin STT (int8) & Piper VITS TTS',
            layer: 'On-Device AI',
            accent: true,
          },
          {
            id: 'crypto',
            label: 'CryptoManager',
            sublabel: 'AES-256-GCM + PBKDF2WithHmacSHA256 (10k iters)',
            layer: 'Room Security',
            accent: true,
          },
          {
            id: 'transport',
            label: 'Bluetooth RFCOMM & Mesh',
            sublabel: 'StreamFramingBuffer, ACK/Retry & MeshRelay TTL',
            layer: 'Transport Layer',
          },
        ],
        architectureFlow: [
          'Speech / Typed Input',
          'AES-256-GCM Room Cipher',
          'Framed Protocol Envelope',
          'Bluetooth RFCOMM / Relay',
          'Decrypt + On-Device TTS',
        ],
        developmentWorkflow: [
          'Implemented `CryptoManager` and `RoomManager` using AES/GCM/NoPadding (256-bit key, 128-bit auth tag, 12-byte IV) and PBKDF2WithHmacSHA256 (10,000 iterations, 16-byte random salt).',
          'Built Bluetooth RFCOMM client/server socket managers (`BluetoothClient`, `BluetoothServer`, `BluetoothConnection`) with newline-delimited stream framing and automated ACK/bounded retries.',
          'Defined 10 Indian language profiles in `Language.kt` (Hindi, Gujarati, Marathi, Kannada, Malayalam, Tamil, Telugu, Odia, Bengali, English) and integrated Sherpa-ONNX native libraries (`v1.13.5`).',
          'Designed `MeshManager` and `MeshRelay` with TTL decrementing and `seenPacketIds` loop prevention, validated via JUnit simulation tests (`MeshMultiHopRoutingTest`, `CryptoManagerTest`).',
        ],
        features: [
          {
            title: 'AES-256-GCM Room Encryption & PBKDF2',
            description: 'Zero-trust room payload encryption verified by `CryptoManagerTest` and `RoomManagerTest`.',
            status: 'implemented',
          },
          {
            title: 'Bluetooth RFCOMM Transport & ACK Protocol',
            description: 'Framed UTF-8 JSON envelopes with duplicate message filtering and up to 3 ACK retries.',
            status: 'implemented',
          },
          {
            title: '10 Indian Language Profiles & On-Device STT/TTS',
            description: 'Domain model covers 10 languages with Sherpa-ONNX Dolphin STT (`model.int8.onnx`) and Piper VITS TTS (`hi-IN` asset bundled).',
            status: 'implemented',
          },
          {
            title: 'Multi-Device Physical Mesh & Wi-Fi Transport',
            description: 'Multi-hop A→B→C routing logic is verified in unit tests; live multi-device field testing, Wi-Fi Direct transport, and voice packs for all 10 languages remain under active development.',
            status: 'in-development',
          },
        ],
        benchmarks: [
          {
            label: 'Configured Languages',
            value: '10 Languages',
            note: 'Hindi, Gujarati, Marathi, Kannada, Malayalam, Tamil, Telugu, Odia, Bengali, English.',
          },
          {
            label: 'Cipher Suite',
            value: 'AES-256-GCM',
            note: '128-bit GCM auth tag + 12-byte random IV + PBKDF2 (10,000 iterations).',
          },
          {
            label: 'Unit Test Coverage',
            value: '8 Test Suites',
            note: 'Covers CryptoManager, RoomManager, MeshRelay, MeshManager, and A→B→C routing simulation.',
          },
        ],
        caveatsAndScope: [
          'Honest Feature Boundary: Multi-hop routing (`MeshRelay`) is tested via JUnit simulations rather than claimed as a fully validated large-scale physical mesh deployment.',
          'In-Progress Capabilities: Wi-Fi peer transport and standalone offline TTS voice packs beyond the bundled `hi-IN` model are still under active development.',
        ],
      },
    },
    {
      slug: 'intrusion-detection-system',
      title: 'Intrusion Detection System',
      subtitle: 'ML-Based Network Traffic Classification on NSL-KDD',
      tier: 'directory',
      category: 'Optimization & ML',
      statusLabel: 'Completed • Live Flask Demo',
      shortDescription:
        'A machine learning network intrusion detection pipeline classifying NSL-KDD traffic across five attack categories using Mutual Information feature selection, SMOTE balancing, Random Forest, and XGBoost.',
      technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Random Forest', 'XGBoost', 'SMOTE', 'Flask'],
      repoUrl: 'https://github.com/naitik2424/Intrusion-Detection-System-Using-AI-ML',
      liveUrl: 'https://intrusion-detection-system-using-ai-ml.onrender.com/',
      screenshots: [
        {
          src: '/images/projects/ids/ids_results.png',
          alt: 'Intrusion Detection System NSL-KDD Evaluation Plot',
          caption: 'Repository output plot showing Random Forest & XGBoost confusion matrices and top 15 feature importances.',
        },
      ],
      visualType: 'screenshots',
      highlightMetrics: [
        { label: 'Dataset Records', value: '22,544' },
        { label: 'Columns (Post-Drop)', value: '42' },
        { label: 'Selected Features', value: 'Top 20 MI' },
        { label: 'Attack Classes', value: '5 Classes' },
      ],
      caseStudy: {
        problemStatement:
          'Signature-based network firewalls struggle to categorize multi-stage or evolving intrusion patterns across imbalanced traffic logs where rare exploits (R2L, U2R) are heavily outnumbered by Normal and DoS traffic.',
        proposedSolution:
          'Built a reproducible preprocessing and classification pipeline on the NSL-KDD dataset (`22,544` records, `42` columns after dropping `difficulty`) mapping raw attack signatures into 5 classes (`Normal`, `DoS`, `Probe`, `R2L`, `U2R`), selecting the top 20 features via Mutual Information, applying SMOTE exclusively on the training split, and serving Random Forest and XGBoost predictions through a Flask web UI.',
        architectureSummary:
          'End-to-end training & Flask inference workflow: CSV ingestion -> 5-class label mapping -> categorical LabelEncoding -> MinMax scaling -> Mutual Information Top-20 selection -> SMOTE oversampling -> Random Forest / XGBoost inference.',
        architectureNodes: [
          {
            id: 'ingest',
            label: 'NSL-KDD CSV (22,544 × 42)',
            sublabel: '41 traffic features + 5-class attack mapping',
            layer: 'Data Ingestion',
          },
          {
            id: 'prep',
            label: 'Encoding + MinMax + MI',
            sublabel: 'LabelEncoder + Top-20 Mutual Information features',
            layer: 'Feature Pipeline',
            accent: true,
          },
          {
            id: 'smote',
            label: 'SMOTE Resampling',
            sublabel: 'Balances minority R2L & U2R classes on train split',
            layer: 'Imbalance Handling',
          },
          {
            id: 'flask',
            label: 'RF / XGBoost + Flask UI',
            sublabel: 'Single-packet & bulk CSV intrusion classification',
            layer: 'Inference & Web App',
            accent: true,
          },
        ],
        developmentWorkflow: [
          'Loaded `nsl_kdd.csv` (`22,544` rows, `43` raw columns -> `42` columns after dropping `difficulty`) and mapped attack types into 5 operational categories.',
          'Applied stratified 75/25 train-test split before fitting MinMaxScaler and Mutual Information feature selection to prevent test leakage.',
          'Balanced rare attack classes (`R2L`, `U2R`) on the training fold using SMOTE and trained 100-tree Random Forest and XGBoost classifiers.',
          'Exported `rf_model.joblib`, `xgb_model.joblib`, `scaler.joblib`, `encoders.joblib`, and `feature_info.joblib` for real-time and CSV bulk inference in Flask.',
        ],
        features: [
          {
            title: '5-Class Threat Taxonomy',
            description: 'Distinguishes Normal traffic, Denial of Service (DoS), Probing/Surveillance (Probe), Remote-to-Local (R2L), and User-to-Root (U2R).',
            status: 'implemented',
          },
          {
            title: 'Mutual Information Feature Reduction',
            description: 'Reduces input dimensionality from 41 traffic features to the top 20 most informative signals.',
            status: 'implemented',
          },
          {
            title: 'SMOTE Training Balance',
            description: 'Synthesizes minority-class training examples without touching the held-out test set.',
            status: 'implemented',
          },
          {
            title: 'Bulk CSV & Interactive Flask Dashboard',
            description: 'Supports both single-record packet inspection and bulk CSV traffic analysis.',
            status: 'implemented',
          },
        ],
        benchmarks: [
          {
            label: 'Dataset Volume',
            value: '22,544 × 42',
            note: 'Verified directly from `nsl_kdd.csv` after removing the `difficulty` column.',
          },
          {
            label: 'Feature Dimensionality',
            value: '41 → 20 Features',
            note: 'Selected via `mutual_info_classif` on scaled training data.',
          },
          {
            label: 'Model Comparison Artifact',
            value: 'ids_results.png',
            note: 'Confusion matrices and feature importance charts generated directly by `intrusion_detection_.py`.',
          },
        ],
        caveatsAndScope: [
          'Academic Dataset Scope: NSL-KDD is a classic benchmark dataset rather than live enterprise packet captures; production deployment would require modern traffic feature extractors and drift monitoring.',
        ],
      },
    },
    {
      slug: 'movie-recommendation-system',
      title: 'Movie Recommendation System',
      subtitle: 'User-Based Collaborative Filtering with Cosine Similarity',
      tier: 'directory',
      category: 'NLP & Recommenders',
      statusLabel: 'Deployed on Streamlit Cloud',
      shortDescription:
        'A user-based collaborative filtering recommender built on the MovieLens Small dataset using Cosine Similarity over a user-movie rating matrix, achieving a reported 0.9754 RMSE.',
      technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Cosine Similarity', 'Streamlit'],
      repoUrl: 'https://github.com/naitik2424/movie_recommendation-system',
      liveUrl: 'https://naitik2424-movie-recommendation-system-app-wxvxbn.streamlit.app/',
      screenshots: [],
      visualType: 'architecture-preview',
      highlightMetrics: [
        { label: 'Algorithm', value: 'User-CF + Cosine' },
        { label: 'Reported RMSE', value: '0.9754' },
        { label: 'Dataset', value: '100,836 Ratings' },
        { label: 'Movies / Users', value: '9,742 / 610' },
      ],
      caseStudy: {
        problemStatement:
          'Users face choice overload across large movie catalogs. The goal was to build and evaluate an interpretable collaborative filtering recommender capable of predicting unseen movie ratings from peer viewing preferences.',
        proposedSolution:
          'Inspected from `app.py` and `movieRecommendation.ipynb`: the pipeline merges `ratings.csv` and `movies.csv` from MovieLens Small (`100,836` ratings, `9,742` movies, `610` users), pivots a `610 × 9,719` user-title rating matrix, computes pairwise user-to-user Cosine Similarity (`sklearn.metrics.pairwise.cosine_similarity`), and generates personalized unseen movie recommendations from the top-10 nearest user neighbors.',
        architectureSummary:
          'MovieLens ZIP ingestion -> Pandas merge & `pivot_table` user-movie matrix -> Cosine Similarity matrix -> Top-10 neighbor selection -> similarity-weighted rating prediction -> Streamlit 3-tab UI.',
        architectureNodes: [
          {
            id: 'movielens',
            label: 'MovieLens Small Dataset',
            sublabel: '100,836 ratings • 9,742 movies • 610 users',
            layer: 'Data Source',
          },
          {
            id: 'matrix',
            label: 'User-Item Pivot Matrix',
            sublabel: '610 × 9,719 user-title ratings (zero-filled)',
            layer: 'Matrix Construction',
          },
          {
            id: 'cosine',
            label: 'Cosine Similarity Engine',
            sublabel: 'Pairwise user vectors → Top-10 peer neighbors',
            layer: 'Collaborative Filtering',
            accent: true,
          },
          {
            id: 'streamlit',
            label: 'Streamlit Interactive UI',
            sublabel: 'Recommendations, Rating History & Peer Similarity tabs',
            layer: 'Web Interface',
          },
        ],
        developmentWorkflow: [
          'Merged MovieLens `ratings.csv` and `movies.csv` and pivoted into a `userId × title` rating matrix.',
          'Computed user-user Cosine Similarity with `scikit-learn` and selected the Top-10 most similar neighbors per target user.',
          'Implemented similarity-weighted rating prediction (`sum(similarity * rating) / sum(similarity)`) and evaluated RMSE on 500 samples from an 80/20 split.',
          'Built a cached 3-tab Streamlit dashboard exposing Personalized Recommendations, User Rating History, and Top-10 Similar Users inspection.',
        ],
        features: [
          {
            title: 'User-Based Collaborative Filtering',
            description: 'Finds the 10 users with highest Cosine Similarity to the active user and scores unseen titles.',
            status: 'implemented',
          },
          {
            title: 'Transparent Neighbor Inspection',
            description: 'Streamlit tabs expose both the user’s past ratings and the exact similarity scores of the 10 nearest neighbors.',
            status: 'implemented',
          },
          {
            title: 'Quantitative RMSE Evaluation',
            description: 'Notebook evaluation measures prediction error against held-out ratings from the 80/20 split.',
            status: 'implemented',
          },
        ],
        benchmarks: [
          {
            label: 'Reported RMSE',
            value: '0.9754',
            note: 'Evaluated in `movieRecommendation.ipynb` across 500 test samples from an 80/20 split.',
          },
          {
            label: 'Matrix Dimensions',
            value: '610 × 9,719',
            note: '610 users across unique movie titles in `ml-latest-small`.',
          },
          {
            label: 'Neighborhood Size',
            value: 'Top-10 Users',
            note: 'Cosine similarity nearest neighbors weighted by peer rating.',
          },
        ],
        caveatsAndScope: [
          'Cold-Start & Sparsity: Standard user-based Cosine Similarity on zero-filled ratings faces cold-start limitations for new users or unrated items.',
        ],
      },
    },
    {
      slug: 'movie-review-sentiment-analysis',
      title: 'Movie Review Sentiment Analysis',
      subtitle: 'TF-IDF + Logistic Regression Binary NLP Classifier (IMDb 50K)',
      tier: 'directory',
      category: 'NLP & Recommenders',
      statusLabel: 'Codec Technologies Project • 88.74% Reported Accuracy',
      shortDescription:
        'An NLP sentiment classification pipeline trained on 50,000 IMDb movie reviews using TF-IDF vectorization and Logistic Regression, achieving 88.74% reported classification accuracy.',
      technologies: ['Python', 'Natural Language Processing', 'TF-IDF', 'Logistic Regression', 'Scikit-learn'],
      repoUrl: 'https://github.com/naitik2424/sentiment-analysis-system',
      liveUrl: 'https://sentiment-analysis-systemgit-yknvpbdteqmly9msyiqkpc.streamlit.app/',
      screenshots: [],
      visualType: 'architecture-preview',
      highlightMetrics: [
        { label: 'Dataset', value: '50,000 IMDb' },
        { label: 'Vectorizer', value: 'TF-IDF' },
        { label: 'Classifier', value: 'Logistic Reg.' },
        { label: 'Reported Accuracy', value: '88.74%' },
      ],
      caseStudy: {
        problemStatement:
          'Raw user-generated movie reviews vary widely in length, vocabulary, and phrasing. Classifying sentiment reliably requires converting unstructured text into discriminative numerical features without heavy compute overhead.',
        proposedSolution:
          'Built a supervised binary NLP pipeline on 50,000 IMDb reviews: cleaning and tokenizing review text, weighting informative n-grams via TF-IDF (`TfidfVectorizer`), and training a regularized Logistic Regression linear classifier for fast positive/negative polarity inference.',
        architectureSummary:
          'IMDb 50k Corpus -> Text Normalization -> TF-IDF Sparse Feature Matrix -> Logistic Regression Decision Boundary -> Polarity & Probability Output.',
        architectureNodes: [
          {
            id: 'imdb',
            label: 'IMDb 50,000 Reviews',
            sublabel: 'Balanced positive & negative movie review corpus',
            layer: 'Dataset',
          },
          {
            id: 'clean',
            label: 'Text Preprocessing',
            sublabel: 'Lowercasing, punctuation/HTML cleanup & tokenization',
            layer: 'Normalization',
          },
          {
            id: 'tfidf',
            label: 'TF-IDF Vectorization',
            sublabel: 'Downweights frequent boilerplate, highlights sentiment terms',
            layer: 'Feature Extraction',
            accent: true,
          },
          {
            id: 'logreg',
            label: 'Logistic Regression',
            sublabel: 'Linear classification yielding 88.74% reported accuracy',
            layer: 'Prediction',
            accent: true,
          },
        ],
        developmentWorkflow: [
          'Cleaned and prepared the 50,000-review IMDb corpus into train and evaluation splits.',
          'Fitted TF-IDF vectorization to transform raw review text into sparse term-importance matrices.',
          'Trained a Scikit-learn Logistic Regression classifier and evaluated held-out classification accuracy (`88.74%`).',
          'Also built a companion Streamlit sentiment dashboard (`sentiment-analysis-system`) supporting NLTK VADER and Hugging Face DistilBERT inference with Plotly visualizations.',
        ],
        features: [
          {
            title: 'Text Preprocessing & Tokenization',
            description: 'Standardizes noisy review text prior to vector space projection.',
            status: 'implemented',
          },
          {
            title: 'TF-IDF Feature Weighting',
            description: 'Captures term specificity across 50,000 reviews while keeping inference fast on CPU.',
            status: 'implemented',
          },
          {
            title: 'Logistic Regression Classification',
            description: 'Produces calibrated class probabilities and interpretable positive/negative feature weights.',
            status: 'implemented',
          },
        ],
        benchmarks: [
          {
            label: 'Reported Classification Accuracy',
            value: '88.74%',
            note: 'Reported on the 50,000-review IMDb dataset using TF-IDF + Logistic Regression.',
          },
          {
            label: 'Corpus Size',
            value: '50,000 Reviews',
            note: 'Associated with AI internship work at Codec Technologies.',
          },
        ],
        caveatsAndScope: [
          'Companion Repository Note: The linked GitHub `sentiment-analysis-system` repository hosts the interactive Streamlit dashboard (VADER + DistilBERT), while the 88.74% TF-IDF + Logistic Regression benchmark belongs to the IMDb 50k internship model.',
        ],
      },
    },
    {
      slug: 'local-ai-assistant-ollama',
      title: 'Local AI Assistant Using Ollama',
      subtitle: 'Streaming Python Agent Loop with Qwen3 4B & Tool Calling',
      tier: 'directory',
      category: 'GenAI & Agents',
      statusLabel: 'AI Engineering Experiment',
      shortDescription:
        'A local Python AI assistant connecting Ollama (Qwen3 4B) via the OpenAI Python SDK with streaming token output, environment configuration, and multi-step tool execution.',
      technologies: [
        'Python',
        'Ollama',
        'Qwen 4B',
        'OpenAI Python SDK',
        'dotenv',
        'Function Calling',
      ],
      repoUrl: 'https://github.com/naitik2424/Simple_AI_Assistant',
      screenshots: [],
      visualType: 'architecture-preview',
      highlightMetrics: [
        { label: 'Local Model', value: 'Qwen3 4B' },
        { label: 'Max Loop Steps', value: '5 Steps' },
        { label: 'Transport', value: 'Streaming SSE' },
        { label: 'Execution', value: '100% Local LLM' },
      ],
      caseStudy: {
        problemStatement:
          'Cloud LLM APIs obscure how tool-calling loops, streaming delta assembly, and environment isolation work under the hood. The goal was to build a clean, local-first agent loop from scratch using Ollama and the standard OpenAI SDK.',
        proposedSolution:
          'Implemented `simple_ai_assistant.py` and `tools.py` using `OpenAI(base_url=..., api_key=...)` pointed at a local Ollama runtime running `qwen3:4b`. The loop streams tokens in real time, accumulates incremental `delta.tool_calls` fragments, executes Python functions (`get_current_time`, `get_city_weather` via `wttr.in`, `get_user_city`), appends `role: "tool"` messages, and loops up to `MAX_STEPS = 5` until the final grounded response is generated.',
        architectureSummary:
          'User → LLM → Tool Selection → Python Tool Execution → Tool Result → LLM Response (bounded multi-step agent loop with streaming output).',
        architectureNodes: [
          {
            id: 'user',
            label: 'User Prompt',
            sublabel: 'CLI chat input appended to conversation history',
            layer: '1. Input',
          },
          {
            id: 'llm',
            label: 'Ollama (Qwen3 4B)',
            sublabel: 'OpenAI SDK chat.completions.create(stream=True)',
            layer: '2. Local LLM',
            accent: true,
          },
          {
            id: 'router',
            label: 'Tool Selection & Dispatch',
            sublabel: 'Parses JSON args & maps to Python functions',
            layer: '3. Tool Router',
          },
          {
            id: 'exec',
            label: 'Python Tool Execution',
            sublabel: 'get_current_time • get_city_weather • get_user_city',
            layer: '4. Execution',
            accent: true,
          },
          {
            id: 'reply',
            label: 'Grounded LLM Response',
            sublabel: 'Appends tool result & streams final answer',
            layer: '5. Synthesis',
          },
        ],
        architectureFlow: [
          'User',
          'LLM',
          'Tool Selection',
          'Python Tool Execution',
          'Tool Result',
          'LLM Response',
        ],
        developmentWorkflow: [
          'Configured local Ollama endpoint (`BASE_URL`, `API_KEY`, `MODEL`) via `python-dotenv` for zero-hardcoded-secrets setup.',
          'Implemented chunked token streaming and incremental `tool_calls` buffer reconstruction across SSE deltas.',
          'Registered JSON-schema tool definitions (`get_current_time`, `get_city_weather`, `get_user_city`) and a `MAX_STEPS = 5` bounded loop.',
          'Added `Code snippets/` experiments (`doc_search.py`, `semantic_search_test.py`, `test_embedding.py`) alongside a sample `knowledge_base/` exploring embeddings and semantic search.',
        ],
        features: [
          {
            title: 'Streaming Token & Tool Delta Assembly',
            description: 'Streams assistant text token-by-token while reconstructing partial tool call names and JSON arguments.',
            status: 'implemented',
          },
          {
            title: 'Bounded Multi-Step Agent Loop',
            description: 'Chains up to 5 model-tool-observation rounds (e.g. resolving user city then querying live city weather).',
            status: 'implemented',
          },
          {
            title: 'External Python Tools',
            description: 'Integrates local system clock, user city lookup, and live weather fetching via `wttr.in`.',
            status: 'implemented',
          },
          {
            title: 'Embeddings & Semantic Search Snippets',
            description: 'Companion scripts in the repository test vector embeddings and document search over local text files.',
            status: 'prototype',
          },
        ],
        benchmarks: [
          {
            label: 'Local Model Runtime',
            value: 'Ollama (qwen3:4b)',
            note: 'Runs locally through the OpenAI-compatible chat completions API.',
          },
          {
            label: 'Step Guardrail',
            value: 'MAX_STEPS = 5',
            note: 'Prevents infinite tool-calling cycles with graceful fallback.',
          },
        ],
        caveatsAndScope: [
          'AI Engineering Experiment: Built as a foundational learning and prototyping system for local LLM tool calling rather than a production multi-user service.',
        ],
      },
    },
  ],

  achievements: [
    {
      id: 'leetcode',
      metric: '400+',
      title: 'LeetCode Problems Solved',
      context: 'Historically reported algorithmic problem-solving across arrays, trees, graphs, DP, and Java DSA.',
      editableNote: 'Editable metric in src/data/portfolioData.ts',
      link: {
        label: 'View LeetCode Profile',
        url: 'https://leetcode.com/u/Naitikkumar7089/',
      },
    },
    {
      id: 'cgpa',
      metric: '8.6',
      title: 'Academic CGPA',
      context: 'B.Tech CSE (Artificial Intelligence & Machine Learning) at IILM University, Greater Noida (2024–2028).',
    },
    {
      id: 'sentiment',
      metric: '88.74%',
      title: 'IMDb Sentiment Accuracy',
      context: 'Reported classification accuracy across 50,000 IMDb reviews using TF-IDF & Logistic Regression.',
    },
    {
      id: 'rmse',
      metric: '0.9754',
      title: 'MovieLens Recommender RMSE',
      context: 'Reported prediction error in collaborative filtering movie recommendation work.',
    },
    {
      id: 'internship',
      metric: 'AI Intern',
      title: 'Codec Technologies (Jun–Jul 2026)',
      context: 'Applied Machine Learning, NLP sentiment classification, and recommender modelling on real-world datasets.',
    },
    {
      id: 'systems',
      metric: '7+ Systems',
      title: 'End-to-End AI & Software Builds',
      context: 'Hands-on engineering spanning ONNX Edge AI, OR-Tools CP-SAT, offline Android crypto, and local Ollama agents.',
      link: {
        label: 'Explore GitHub',
        url: 'https://github.com/naitik2424',
      },
    },
  ],

  education: [
    {
      id: 'iilm-btech',
      degree: 'B.Tech in Computer Science and Engineering',
      specialization: 'Artificial Intelligence & Machine Learning',
      institution: 'IILM University, Greater Noida',
      location: 'Greater Noida, Uttar Pradesh, India',
      duration: '2024 – 2028 (Expected)',
      cgpa: '8.6',
      focusAreas: [
        'Machine Learning & Deep Learning',
        'Data Structures & Algorithms (Java)',
        'Natural Language Processing & Computer Vision',
        'Database Management & Backend Engineering',
      ],
    },
  ],

  /**
   * Editable Certifications Registry
   * Replace placeholder entries with verified titles, dates, image paths,
   * and verification URLs once your AICTE and ICAC certificates are ready.
   */
  certifications: [
    {
      id: 'aicte-cert',
      name: 'AICTE Certification Slot',
      issuer: 'AICTE',
      date: 'Add completion date',
      status: 'placeholder',
      note: 'Editable template slot — add exact certificate title, image path, date, and verification URL in src/data/portfolioData.ts.',
    },
    {
      id: 'icac-cert',
      name: 'ICAC Certification Slot',
      issuer: 'ICAC',
      date: 'Add completion date',
      status: 'placeholder',
      note: 'Editable template slot — add exact certificate title, image path, date, and verification URL in src/data/portfolioData.ts.',
    },
  ],
};
