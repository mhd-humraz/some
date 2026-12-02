export type Project = {
  id: string;
  title: string;
  fullTitle: string;
  category: string;
  description: string;
  technologies: string[];
  github: string;
  demo?: string;
  visual: 'sign' | 'cassie' | 'pockiva';
  overview: string;
  problem: string;
  approach: string;
  architecture: string[];
  implementation: string[];
  engineeringNotes: string[];
  delivered: string[];
  boundaries: string[];
  learnings: string[];
};

export const projects: Project[] = [
  {
    id: '001',
    title: 'SignSpeak AI',
    fullTitle: 'Indian Sign Language to Malayalam accessibility project',
    category: 'AI / COMPUTER VISION / ACCESSIBILITY',
    description:
      'A browser-camera workflow that turns hand-sign samples into a personal gesture recognizer, with Malayalam text output.',
    technologies: ['Python', 'Django', 'Django REST Framework', 'MediaPipe', 'scikit-learn', 'SQLite'],
    github: 'https://github.com/mhd-humraz/sign-language-transilator',
    visual: 'sign',
    overview:
      'SignSpeak AI is a Django application for collecting hand-sign examples, training per-user classifiers, and recognizing signs from a webcam stream.',
    problem:
      'The project explores an accessible way to map selected hand signs to Malayalam text. Its workflow focuses on capturing and learning examples for a user rather than claiming broad, production-grade sign-language translation.',
    approach:
      'A camera frame is processed by MediaPipe into 21 hand landmarks. The landmarks are normalized relative to the wrist and hand size, stored as a 63-value feature vector, and used to train a selected scikit-learn classifier.',
    architecture: [
      'Browser camera',
      'MediaPipe landmarks',
      'Normalized 63-value features',
      'User-selected classifier',
      'Malayalam text + speech',
    ],
    implementation: [
      'Django handles the application, accounts, sign labels, sample records, training and prediction endpoints.',
      'MediaPipe extracts 21 hand landmarks; normalized x, y and z coordinates form the feature vector.',
      'Random Forest, KNN and SVM are available as training choices; saved models are scoped by user.',
      'Predictions appear with Malayalam text and browser Web Speech API output.',
      'SQLite stores application records and landmark samples.',
    ],
    engineeringNotes: [
      'Landmark normalization uses the wrist as an origin and scales by hand size before samples are stored.',
      'The documented workflow recommends collecting varied samples and retraining after adding signs.',
    ],
    delivered: [
      'User sign and sample management.',
      'Model training and real-time prediction endpoints.',
      'Webcam capture, prediction display and speech output.',
    ],
    boundaries: [
      'This is a selected-sign recognition workflow, not a claim of full natural-language sign translation.',
      'No model-accuracy or latency benchmarks are published in the project documentation.',
      'Sequence-based LSTM modeling is listed as future work, not an implemented feature.',
    ],
    learnings: [
      'The documented pipeline makes the feature-engineering boundary explicit: camera input becomes normalized landmarks before classification.',
      'A future iteration could evaluate temporal gesture models and report results on a defined dataset.',
    ],
  },
  {
    id: '002',
    title: 'CASSIE',
    fullTitle: 'A Software-Based V2V Intelligent Vehicle Safety and Collision Threat Detection Platform',
    category: 'INTELLIGENT MOBILITY / SOFTWARE ENGINEERING',
    description:
      'A simulator-independent V2V safety demonstration: simulated vehicle messages pass through security checks and threat evaluation before alerts reach a live dashboard.',
    technologies: ['Python', 'FastAPI', 'WebSockets', 'HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/mhd-humraz/CASSIE',
    demo: 'https://cas-sie.vercel.app',
    visual: 'cassie',
    overview:
      'CASSIE models vehicle-to-vehicle safety communication and collision-threat scenarios as a software demonstration. Its core can process snapshots without importing a vehicle simulator.',
    problem:
      'Threat evaluation and communication behavior can be difficult to explore without vehicle hardware. CASSIE provides a software environment for observing simulated messages, validation, alerts and scenario behavior.',
    approach:
      'Vehicle snapshots are broadcast through a radio model, authenticated and checked for replay or implausible movement, then evaluated by geometry-based threat rules. Alert updates are streamed to a dashboard.',
    architecture: [
      'Input / scenarios',
      'BSM radio simulation',
      'HMAC + kinematic checks',
      'Threat evaluation',
      'FastAPI / WebSocket dashboard',
    ],
    implementation: [
      'The Python engine orchestrates message broadcast, security verification, threat evaluation and alert episodes.',
      'The threat engine evaluates time-to-collision and corridor alignment alongside documented warning scenarios.',
      'FastAPI provides HTTP endpoints; WebSockets stream snapshots to the dashboard.',
      'An optional observer handles JSONL/CSV logs separately from the immutable engine snapshots.',
      'External SUMO or CARLA snapshots can be supplied through a bridge adapter; those simulators are optional.',
    ],
    engineeringNotes: [
      'The core separates simulator-independent engine logic from API serialization, dashboard presentation and optional logging.',
      'Messages use HMAC-SHA256 validation with timestamp, replay and kinematic checks; the documented development key fallback is not production key management.',
    ],
    delivered: [
      'Scenario-based software demonstrations and a live dashboard.',
      'Vehicle message simulation, alert evaluation and security-event reporting.',
      'An optional bridge boundary for externally supplied simulator snapshots.',
    ],
    boundaries: [
      'CASSIE is a software demonstration, not a production road-safety system.',
      'It does not include physical vehicle hardware integration, autonomous braking or steering control.',
      'Vehicle geometry and lane relationships are approximations; no performance or safety certification is claimed.',
    ],
    learnings: [
      'Keeping the engine, API boundary and observer concerns separate makes the simulator boundary easier to test and extend.',
      'A future iteration could validate threat behavior against richer road geometry and externally measured scenarios.',
    ],
  },
  {
    id: '003',
    title: 'POCKIVA',
    fullTitle: 'Offline-first Flutter savings goal tracker',
    category: 'FLUTTER / MOBILE DEVELOPMENT / PERSONAL FINANCE',
    description:
      'A local-first savings tracker for setting goals, recording deposits and reviewing progress without an account or network connection.',
    technologies: ['Flutter', 'Dart', 'SQLite', 'Provider', 'SharedPreferences'],
    github: 'https://github.com/mhd-humraz/pockiva',
    visual: 'pockiva',
    overview:
      'Pockiva is an Android savings tracker built with Flutter. Goals and savings entries live locally, so the application does not depend on sign-in or a backend.',
    problem:
      'A savings habit should be trackable without requiring a cloud account or an always-connected service. Pockiva explores a focused, on-device workflow for goals and daily progress.',
    approach:
      'Users create goals, choose flexible or fixed savings, record daily entries and monitor progress. SQLite stores savings data locally; SharedPreferences stores the theme preference.',
    architecture: [
      'Flutter interface',
      'Provider state',
      'Goal + daily-entry workflow',
      'SQLite local data',
      'SharedPreferences theme',
    ],
    implementation: [
      'Flutter and Dart provide the Android application interface and behavior.',
      'Provider is listed in the project stack for state management.',
      'SQLite stores goals and savings entries on the device.',
      'SharedPreferences persists the selected theme.',
    ],
    engineeringNotes: [
      'Local persistence keeps the primary tracking workflow available offline.',
      'The repository documents that data is not synchronized between devices and that there is no cloud database.',
    ],
    delivered: [
      'Multiple savings goals and flexible or fixed savings modes.',
      'Daily entry tracking, progress views and dark/light themes.',
      'A no-account, offline-first application backed by local storage.',
    ],
    boundaries: [
      'There are no financial-service integrations, cloud sync or multi-device synchronization.',
      'Savings data belongs to the local installation; export and restore are listed as future improvements.',
      'No user growth or financial outcome metrics are published.',
    ],
    learnings: [
      'The project keeps its data boundary local and clearly documents the trade-off: simple offline use without cross-device sync.',
      'A future release could prioritize user-controlled backup and restore before adding broader integrations.',
    ],
  },
];

export const skillGroups = [
  { title: 'LANGUAGES', items: ['Python', 'JavaScript', 'C', 'Dart'] },
  { title: 'FRONTEND', items: ['HTML', 'CSS', 'React', 'Tailwind CSS', 'Bootstrap'] },
  { title: 'BACKEND', items: ['Django', 'Django REST Framework', 'Node.js', 'Express.js', 'REST APIs'] },
  { title: 'MOBILE', items: ['Flutter', 'Provider', 'GoRouter', 'Material 3'] },
  { title: 'AI / DATA', items: ['TensorFlow', 'scikit-learn', 'OpenCV', 'MediaPipe', 'NumPy', 'Pandas'] },
  { title: 'DATA & TOOLS', items: ['MongoDB', 'SQLite', 'Git', 'GitHub', 'VS Code', 'Streamlit', 'Canva'] },
  { title: 'ENGINEERING', items: ['Clean Architecture', 'Repository Pattern', 'MVVM', 'JWT Authentication'] },
];

export const researchTopics = [
  'Deep learning',
  'Computer vision',
  'Machine learning',
  'Accessibility AI',
  'Gesture recognition',
  'Experimental AI',
  'Intelligent software systems',
];
