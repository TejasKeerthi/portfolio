export const github = 'https://github.com/TejasKeerthi'
export const contactEmail = import.meta.env.VITE_CONTACT_EMAIL?.trim() || ''
export const linkedin = import.meta.env.VITE_LINKEDIN_URL?.trim() || ''

export const projects = [
  {
    id: 'direly', name: 'Direly', repo: 'Direly', type: 'AI / ML', label: 'Forked prototype',
    title: 'Debugging AI agent regressions', summary: 'An evidence-driven evaluation dashboard for comparing agent versions, tracing failures, and exploring possible fixes.',
    description: 'Agent behavior can change when prompts, tools, retrieval or code evolve. Direly brings comparison, failure inspection and replay workflows into a single debugging interface.',
    stack: ['React', 'Tailwind CSS', 'REST APIs'], visual: 'trace', color: '#aed7fd',
    features: ['Compare agent versions and identify regressions', 'Inspect failure cohorts and tool-call traces', 'Explore replay and fix-validation workflows using demo data or API integration hooks'],
    note: 'Forked prototype on GitHub. The repository contains the frontend; the README describes the intended MongoDB-backed system. A fully deployed backend is not claimed.',
    steps: ['Compare versions','Inspect traces','Review causes','Replay & verify'],
    stepDetails: ['Compare evaluation runs to surface changes in agent performance.', 'Inspect tool-call traces and failure cohorts to examine behavior.', 'Explore candidate causes across prompts, tools, models and retrieval.', 'Review the replay and fix-validation workflow in the dashboard.'],
  },
  {
    id: 'raah', name: 'RAAH', repo: 'RAAH', type: 'Full-stack', label: 'Travel planning platform',
    title: 'Making India travel easier to plan', summary: 'Personalized travel planning across 257 attractions in 116 destinations and all 36 states and union territories.',
    description: 'Raah helps travelers turn a large catalog of Indian destinations into organized, shareable itineraries. It combines discovery, map-based planning and preference-based recommendations.',
    stack: ['React', 'TypeScript', 'Leaflet', 'Supabase'], visual: 'map', color: '#f6bb82',
    features: ['257 attractions and 116 destinations across India', 'Multi-stop itineraries, maps, route links, PDF export and share links', 'Preference-based ranking and optional Supabase profiles protected by row-level policies'],
    note: 'The catalog works without an AI key. Authentication and optional Gemini features require a configured deployment.',
    live: 'https://tejaskeerthi.github.io/RAAH/', steps: ['Discover','Personalize','Build itinerary','Share'],
    stepDetails: ['Browse destinations and categorize attractions by interest.', 'Rank matches by travel preferences and pace.', 'Reorder stops and explore the map with visit and distance information.', 'Export a PDF or share an itinerary link.'],
  },
  {
    id: 'sentinel', name: 'Sentinel-Net', repo: 'Sentinal-net', type: 'AI / ML', label: 'Reliability monitoring',
    title: 'Spotting software reliability risks', summary: 'A monitoring dashboard that turns GitHub commit and issue signals into an interpretable risk view.',
    description: 'Sentinel-Net explores how software activity and semantic signals can inform a reliability dashboard. It combines an API, NLP analysis and visual trend monitoring.',
    stack: ['Python', 'FastAPI', 'React', 'MongoDB'], visual: 'chart', color: '#acd5fc',
    features: ['Repository-level commit and issue signal analysis', 'NLP sentiment processing and risk scoring', 'Temporal trends, reports, GitHub integration and CI/CD workflow configuration'],
    note: 'Risk models and dashboard data are experimental; no independently verified precision or production reliability claim is made.',
    live: 'https://tejaskeerthi.github.io/Sentinal-net/',
    steps: ['Collect signals','Analyze text','Score risk','Show trends'],
    stepDetails: ['Collect commit and issue activity from a repository.', 'Analyze text and other software signals with NLP.', 'Combine engineered features into a risk estimate.', 'Explore scores and trends in the dashboard.'],
  },
  {
    id: 'garden', name: 'Digital Garden', repo: 'Digital_Garden', type: 'Full-stack', label: 'Knowledge workspace',
    title: 'Connecting notes into knowledge', summary: 'A study workspace for organizing resources, tagging subjects and visualizing connections in a knowledge graph.',
    description: 'Instead of isolating learning resources in folders, Digital Garden experiments with connecting notes and subjects through graph-based navigation.',
    stack: ['React', 'Java', 'Spring Boot', 'Neo4j', 'PostgreSQL'], visual: 'graph', color: '#a0cffc',
    features: ['Study resource organization and PDF text extraction', 'Subject tagging and graph visualization', 'Java/Spring Boot architecture with prototyped AI note linking'],
    note: 'The frontend has a documented Vercel demo. AI note-linking is a prototype; the full backend configuration is not assumed to be live.',
    live: 'https://garden-ten-silk.vercel.app/', steps: ['Collect notes','Tag subjects','Link concepts','Explore graph'],
    stepDetails: ['Import or collect learning resources.', 'Organize notes with subject-level metadata.', 'Explore prototyped concept-linking components.', 'Navigate connections through a knowledge graph.'],
  },
  {
    id: 'artvault', name: 'ArtVault', repo: 'ART-VAULT', type: 'Web', label: 'Team project',
    title: 'A digital gallery for creators', summary: 'A responsive digital-art gallery with authentication, artwork display and 3D model previews.',
    description: 'A collaborative web project that brings artwork presentation and interactive models to a browser-based gallery.',
    stack: ['JavaScript', 'HTML/CSS', 'Firebase', 'Tailwind CSS'], visual: 'gallery', color: '#adcfef',
    features: ['Email/password and Google sign-in with Firebase', 'Artwork gallery and 3D model viewing support', 'GitHub Pages deployment configuration'],
    note: 'Team project with Mandadapu Lokesh and Shlok Jella.',
    live: 'https://tejaskeerthi.github.io/ART-VAULT/',
    steps: ['Sign in','Browse artwork','View model','Explore gallery'],
    stepDetails: ['Authenticate using the supported Firebase flows.', 'Browse the digital artwork gallery.', 'Interact with supported 3D model previews.', 'Explore the responsive gallery across devices.'],
  },
  {
    id: 'jarvis', name: 'JARVIS Omega', repo: 'automationhackathon', type: 'AI / ML', label: 'Hackathon fork',
    title: 'Document analysis and automation', summary: 'A hackathon repository for document uploads, NLP analysis, voice input and a modular command-center interface.',
    description: 'This team-oriented hackathon project explores document-analysis workflows with an Express backend and a browser-based interface.',
    stack: ['Node.js', 'Express', 'MongoDB', 'JavaScript'], visual: 'docs', color: '#b6dafc',
    features: ['Document upload and module-based organization', 'NLP extraction and chatbot-style interface', 'Authentication and REST API implementation'],
    note: 'Forked hackathon repository; shown as collaborative work, not as a solo-built product.',
    steps: ['Upload','Organize','Analyze','Review'],
    stepDetails: ['Upload a supported document.', 'Select a document module.', 'Use NLP tooling to extract information.', 'Review analysis results in the dashboard.'],
  },
  {
    id: 'regression', name: 'House Price Regression', repo: 'SCT_ML_1', type: 'AI / ML', label: 'ML exercise',
    title: 'Estimating property prices', summary: 'A small machine-learning exercise implementing house-price regression with a training dataset.',
    description: 'A focused Python learning project that explores numerical prediction from a structured training dataset.',
    stack: ['Python', 'Regression', 'Data analysis'], visual: 'chart', color: '#e5c38c',
    features: ['Python regression script', 'Training dataset in the repository', 'Applied numerical prediction exercise'],
    note: 'Educational experiment, not a deployed valuation service.',
    steps: ['Load data','Prepare features','Train','Predict'],
    stepDetails: ['Load the training data.', 'Prepare numerical features.', 'Fit a regression model.', 'Produce estimates from the fitted model.'],
  },
  {
    id: 'classifier', name: 'Image Classifier', repo: 'SCT_ML_3', type: 'AI / ML', label: 'ML exercise',
    title: 'Exploring image classification', summary: 'A Python machine-learning exercise with image-classification code and training images.',
    description: 'A compact exercise in using labeled image data to explore machine-learning classification.',
    stack: ['Python', 'SVM', 'Computer vision'], visual: 'gallery', color: '#b6d1eb',
    features: ['Image classification script', 'Labeled training-image folder', 'Computer vision and classification practice'],
    note: 'Educational experiment; accuracy and production readiness are not claimed.',
    steps: ['Load images','Extract features','Train','Classify'],
    stepDetails: ['Load the training image dataset.', 'Prepare input features for classification.', 'Train a classification model.', 'Evaluate predicted classes.'],
  },
]

// Put the original flagship ahead of the forked prototype.
projects.unshift(projects.splice(projects.findIndex(p => p.id === 'raah'), 1)[0])

export const skills = [
  {name:'AI & data', intro:'Modeling, evaluation and applied intelligence', tags:['Python','scikit-learn','pandas','NumPy','NLP','OpenCV','Gemini API','LLM prompt engineering']},
  {name:'Web & backend', intro:'Product interfaces and API development', tags:['React','TypeScript','JavaScript','FastAPI','Flask','REST APIs','Node.js','Java','Spring Boot (basics)','HTML/CSS','Tailwind CSS']},
  {name:'Data & delivery', intro:'Storage, versioning and deployment', tags:['SQL','MongoDB','PostgreSQL','Supabase','Firebase','SQLite','MySQL','Git','GitHub Actions','Docker','CI/CD','Vercel','C']},
]
export const certifications = [
  {title:'Building LLM Applications with Prompt Engineering', issuer:'NVIDIA'},
  {title:'MongoDB Certified Associate Developer', issuer:'MongoDB University'},
  {title:'PCAP — Certified Associate Python Programmer', issuer:'Python Institute'},
]
export const initialRepos = [
  {name:'RAAH',language:'TypeScript',pushed_at:'2026-12-04'},
  {name:'Direly',language:'',pushed_at:'2026-10-10',fork:true},
  {name:'SCT_ML_3',language:'Python',pushed_at:'2026-07-07'},
  {name:'SCT_ML_1',language:'Python',pushed_at:'2026-06-30'},
  {name:'Sentinal-net',language:'Python',pushed_at:'2026-04-06'},
  {name:'Digital_Garden',language:'JavaScript',pushed_at:'2026-03-05'},
  {name:'ART-VAULT',language:'HTML',pushed_at:'2025-11-16'},
  {name:'automationhackathon',language:'',pushed_at:'2025-10-28',fork:true},
  {name:'portfolio'}, {name:'RepRight'}, {name:'SCT_ML_2'}, {name:'SCT_ML_4'}, {name:'SOA'}, {name:'FSAD'},
]
