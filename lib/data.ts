export type Course = {
  slug: string;
  title: string;
  tagline: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  duration: string;
  format: string;
  overview: string;
  outcomes: string[];
  projects: string[];
  curriculum: { module: string; topics: string[] }[];
  careerPath: string[];
  faqs: { q: string; a: string }[];
  icon: string;
  color: string;
  featured?: boolean;
};

export const courses: Course[] = [
  {
    slug: 'data-science-ai-bootcamp',
    title: 'Data Science & AI Professional Bootcamp',
    tagline: 'Our flagship 8-week immersive program',
    level: 'All Levels',
    duration: '8 Weeks',
    format: 'Live + Hands-on Labs',
    icon: 'BrainCircuit',
    color: 'from-primary to-accent',
    featured: true,
    overview:
      'An end-to-end, project-driven bootcamp that takes you from Python fundamentals to deploying machine learning models and BI dashboards. You build a real portfolio, solve industry case studies, and graduate career-ready.',
    outcomes: [
      'Master Python, NumPy, and Pandas for data manipulation',
      'Query and analyze data with SQL',
      'Build interactive dashboards in Power BI and Tableau',
      'Apply machine learning algorithms to real datasets',
      'Understand statistics for data-driven decision making',
      'Deploy models with Streamlit and Flask',
      'Version control with Git and GitHub',
      'Complete a capstone project and portfolio',
    ],
    projects: [
      'End-to-end Data Science Capstone',
      'Power BI Executive Dashboard',
      'Tableau Sales Analytics Dashboard',
      'Customer Churn Prediction Model',
      'Streamlit ML Web App',
    ],
    curriculum: [
      {
        module: 'Foundations — Python for Data Science',
        topics: ['Python syntax & data structures', 'Functions & modules', 'NumPy arrays & operations', 'Pandas DataFrames'],
      },
      {
        module: 'Data Wrangling & SQL',
        topics: ['Data cleaning & transformation', 'Exploratory data analysis', 'SQL queries & joins', 'Aggregations & window functions'],
      },
      {
        module: 'Statistics & Data Visualization',
        topics: ['Descriptive & inferential statistics', 'Hypothesis testing', 'Matplotlib & Seaborn', 'Storytelling with data'],
      },
      {
        module: 'Business Intelligence — Power BI & Tableau',
        topics: ['Power BI data modeling & DAX', 'Interactive dashboards', 'Tableau visual analytics', 'Executive reporting'],
      },
      {
        module: 'Machine Learning',
        topics: ['Supervised & unsupervised learning', 'Regression & classification', 'Model evaluation & tuning', 'Feature engineering'],
      },
      {
        module: 'Deployment & Career',
        topics: ['Git & GitHub', 'Streamlit & Flask apps', 'Capstone project', 'Resume, LinkedIn & interview prep'],
      },
    ],
    careerPath: ['Data Analyst', 'Data Scientist', 'BI Developer', 'ML Engineer', 'Analytics Consultant'],
    faqs: [
      { q: 'Do I need prior programming experience?', a: 'No. The bootcamp starts from Python fundamentals and builds up. Beginners are welcome.' },
      { q: 'Is it live or pre-recorded?', a: 'Live interactive classes with hands-on labs, assignments, and code reviews.' },
      { q: 'Will I get a certificate?', a: 'Yes — a verifiable certificate upon successful completion of the capstone project.' },
      { q: 'Do you help with jobs?', a: 'We provide career mentorship, GitHub portfolio building, LinkedIn optimization, ATS resume, and mock interviews.' },
    ],
  },
  {
    slug: 'machine-learning',
    title: 'Machine Learning Specialization',
    tagline: 'Go deeper into ML algorithms and deployment',
    level: 'Intermediate',
    duration: '6 Weeks',
    format: 'Live + Project Based',
    icon: 'Cpu',
    color: 'from-accent to-primary',
    overview:
      'A focused deep-dive into machine learning — from regression and classification to clustering, model optimization, and production deployment. Ideal for those with Python basics.',
    outcomes: [
      'Implement regression, classification & clustering',
      'Engineer and select features',
      'Tune hyperparameters and evaluate models',
      'Build ML pipelines with scikit-learn',
      'Deploy models as web apps',
    ],
    projects: ['House Price Predictor', 'Customer Segmentation Engine', 'Credit Risk Model', 'ML Web App Deployment'],
    curriculum: [
      { module: 'ML Foundations', topics: ['Supervised vs unsupervised', 'Train/test split', 'Bias-variance tradeoff'] },
      { module: 'Regression & Classification', topics: ['Linear & logistic regression', 'Decision trees', 'Random forests'] },
      { module: 'Unsupervised Learning', topics: ['K-Means', 'PCA', 'DBSCAN'] },
      { module: 'Model Optimization', topics: ['Cross-validation', 'Hyperparameter tuning', 'Ensemble methods'] },
      { module: 'Deployment', topics: ['Streamlit apps', 'Flask APIs', 'Model serialization'] },
    ],
    careerPath: ['ML Engineer', 'Data Scientist', 'AI Developer'],
    faqs: [
      { q: 'Prerequisites?', a: 'Working knowledge of Python and basic statistics.' },
      { q: 'Tools used?', a: 'scikit-learn, Pandas, Streamlit, Flask, Git.' },
    ],
  },
  {
    slug: 'data-analytics',
    title: 'Data Analytics Professional',
    tagline: 'Turn raw data into business decisions',
    level: 'Beginner',
    duration: '5 Weeks',
    format: 'Live + Hands-on',
    icon: 'BarChart3',
    color: 'from-success to-accent',
    overview:
      'Master the complete data analytics workflow — from data collection and cleaning to analysis, visualization, and storytelling. Perfect for aspiring analysts and career switchers.',
    outcomes: [
      'Clean and transform messy datasets',
      'Perform exploratory data analysis',
      'Build compelling visualizations',
      'Communicate insights to stakeholders',
      'Use Excel, SQL, and Python for analytics',
    ],
    projects: ['Sales Performance Dashboard', 'Customer Behavior Analysis', 'KPI Tracker', 'Executive Report'],
    curriculum: [
      { module: 'Analytics Foundations', topics: ['Data lifecycle', 'Metrics & KPIs', 'Excel for analysts'] },
      { module: 'SQL for Analytics', topics: ['Queries', 'Joins', 'Aggregations'] },
      { module: 'Python & Pandas', topics: ['DataFrames', 'Cleaning', 'EDA'] },
      { module: 'Visualization', topics: ['Matplotlib', 'Seaborn', 'Storytelling'] },
    ],
    careerPath: ['Data Analyst', 'Business Analyst', 'Analytics Consultant'],
    faqs: [
      { q: 'Beginner friendly?', a: 'Yes — no prior experience required.' },
      { q: 'Which tools?', a: 'Excel, SQL, Python (Pandas), Matplotlib, Seaborn.' },
    ],
  },
  {
    slug: 'power-bi',
    title: 'Power BI Mastery',
    tagline: 'Build executive-grade BI dashboards',
    level: 'All Levels',
    duration: '4 Weeks',
    format: 'Live + Project Based',
    icon: 'LayoutDashboard',
    color: 'from-warning to-primary',
    overview:
      'From connecting data sources to building interactive, executive-grade dashboards with DAX. You will build a portfolio of real BI dashboards.',
    outcomes: [
      'Connect and model data in Power BI',
      'Write DAX measures and calculated columns',
      'Build interactive dashboards and reports',
      'Publish and share dashboards via Power BI Service',
      'Apply row-level security',
    ],
    projects: ['Executive Sales Dashboard', 'HR Analytics Dashboard', 'Financial KPI Report'],
    curriculum: [
      { module: 'Power BI Basics', topics: ['Interface', 'Data sources', 'Power Query'] },
      { module: 'Data Modeling', topics: ['Star schema', 'Relationships', 'DAX basics'] },
      { module: 'Advanced DAX', topics: ['Time intelligence', 'Calculated tables', 'Measures'] },
      { module: 'Dashboards & Sharing', topics: ['Visualizations', 'Power BI Service', 'Row-level security'] },
    ],
    careerPath: ['BI Developer', 'Power BI Analyst', 'Data Analyst'],
    faqs: [
      { q: 'Do I need a Power BI license?', a: 'Power BI Desktop is free. We guide you on setup.' },
      { q: 'Will I build real dashboards?', a: 'Yes — multiple portfolio-ready dashboards.' },
    ],
  },
  {
    slug: 'tableau',
    title: 'Tableau Desktop Specialist',
    tagline: 'Create stunning visual analytics',
    level: 'All Levels',
    duration: '4 Weeks',
    format: 'Live + Project Based',
    icon: 'PieChart',
    color: 'from-accent to-success',
    overview:
      'Learn Tableau from the ground up — connecting data, building calculated fields, and designing interactive dashboards that tell compelling stories.',
    outcomes: [
      'Connect and blend data sources',
      'Create calculated fields and table calculations',
      'Design interactive dashboards',
      'Publish to Tableau Public / Server',
    ],
    projects: ['Sales Analytics Dashboard', 'Regional Performance Dashboard', 'Story Points Presentation'],
    curriculum: [
      { module: 'Tableau Basics', topics: ['Interface', 'Data connections', 'Basic charts'] },
      { module: 'Calculations', topics: ['Calculated fields', 'Table calculations', 'LOD expressions'] },
      { module: 'Dashboards', topics: ['Interactive dashboards', 'Story points', 'Publishing'] },
    ],
    careerPath: ['Tableau Developer', 'BI Analyst', 'Data Visualization Specialist'],
    faqs: [
      { q: 'Is Tableau free?', a: 'Tableau Public is free. We help you set it up.' },
    ],
  },
  {
    slug: 'python-programming',
    title: 'Python Programming',
    tagline: 'From zero to confident Python developer',
    level: 'Beginner',
    duration: '4 Weeks',
    format: 'Live + Hands-on',
    icon: 'Code2',
    color: 'from-primary to-success',
    overview:
      'A complete introduction to Python — syntax, data structures, OOP, file handling, and an intro to libraries used in data science.',
    outcomes: [
      'Write clean Python code',
      'Use data structures effectively',
      'Apply OOP principles',
      'Work with files and APIs',
      'Intro to Pandas and NumPy',
    ],
    projects: ['CLI App', 'Data Scraper', 'Mini API', 'Automation Script'],
    curriculum: [
      { module: 'Python Basics', topics: ['Variables', 'Data types', 'Control flow'] },
      { module: 'Data Structures', topics: ['Lists', 'Dictionaries', 'Sets', 'Tuples'] },
      { module: 'Functions & OOP', topics: ['Functions', 'Classes', 'Inheritance'] },
      { module: 'Files & Libraries', topics: ['File I/O', 'Requests', 'Pandas intro'] },
    ],
    careerPath: ['Python Developer', 'Automation Engineer', 'Data Analyst'],
    faqs: [{ q: 'Beginner friendly?', a: 'Absolutely — no experience needed.' }],
  },
  {
    slug: 'sql-data-wrangling',
    title: 'SQL & Data Wrangling',
    tagline: 'Master the language of data',
    level: 'All Levels',
    duration: '3 Weeks',
    format: 'Live + Hands-on',
    icon: 'Database',
    color: 'from-warning to-accent',
    overview:
      'From basic SELECT to advanced window functions, CTEs, and query optimization. Essential for analysts, data scientists, and engineers.',
    outcomes: [
      'Write complex SQL queries',
      'Use JOINs, subqueries, and CTEs',
      'Apply window functions',
      'Optimize query performance',
    ],
    projects: ['Sales Analysis Query Set', 'Customer Cohort Analysis', 'Reporting Views'],
    curriculum: [
      { module: 'SQL Basics', topics: ['SELECT', 'WHERE', 'ORDER BY', 'GROUP BY'] },
      { module: 'Joins & Subqueries', topics: ['INNER/LEFT/RIGHT JOIN', 'Subqueries', 'CTEs'] },
      { module: 'Advanced SQL', topics: ['Window functions', 'Indexes', 'Query optimization'] },
    ],
    careerPath: ['Data Analyst', 'Data Engineer', 'Database Developer'],
    faqs: [{ q: 'Which database?', a: 'PostgreSQL — skills transfer to any SQL database.' }],
  },
  {
    slug: 'business-intelligence',
    title: 'Business Intelligence Professional',
    tagline: 'End-to-end BI from data to decision',
    level: 'Intermediate',
    duration: '6 Weeks',
    format: 'Live + Project Based',
    icon: 'TrendingUp',
    color: 'from-primary to-warning',
    overview:
      'A comprehensive BI program covering data pipelines, modeling, dashboards (Power BI + Tableau), and executive reporting. For future BI developers and analysts.',
    outcomes: [
      'Build end-to-end BI solutions',
      'Model data with star schemas',
      'Create executive dashboards',
      'Deliver data-driven insights',
    ],
    projects: ['Executive BI Dashboard', 'Sales Pipeline Report', 'Financial Analytics Model'],
    curriculum: [
      { module: 'BI Foundations', topics: ['BI lifecycle', 'Requirements', 'Data sources'] },
      { module: 'ETL & Modeling', topics: ['Power Query', 'Star schema', 'Data cleansing'] },
      { module: 'Dashboards', topics: ['Power BI', 'Tableau', 'DAX & calculations'] },
      { module: 'Reporting', topics: ['Executive reports', 'Storytelling', 'Automation'] },
    ],
    careerPath: ['BI Developer', 'BI Analyst', 'Analytics Manager'],
    faqs: [{ q: 'Prerequisites?', a: 'Basic Excel and data awareness.' }],
  },
];

export const trustBadges = [
  '100% Hands-on Learning',
  'End-to-End Project Based Learning',
  'Live Interactive Classes',
  'Career Mentorship',
  'Industry Projects',
  'Corporate Trainers',
  'Portfolio Building',
  'Certificate Verification',
];

export const whyChooseUs = [
  { title: 'Live Interactive Training', desc: 'Real-time classes with direct mentor interaction — not passive recordings.', icon: 'Radio' },
  { title: 'End-to-End Project Based Learning', desc: 'Every concept is reinforced by building real, deployable projects.', icon: 'FolderGit2' },
  { title: 'Learn by Building', desc: 'You write code from day one. Theory follows practice, not the other way around.', icon: 'Hammer' },
  { title: 'Real Industry Case Studies', desc: 'Solve problems sourced from banking, retail, healthcare, and telecom.', icon: 'Briefcase' },
  { title: 'Corporate-Level Datasets', desc: 'Train on large, realistic datasets that mirror enterprise environments.', icon: 'Database' },
  { title: 'Portfolio Development', desc: 'Graduate with a GitHub portfolio that proves what you can do.', icon: 'Github' },
  { title: 'GitHub Portfolio', desc: 'Every project is version-controlled and deployed to your GitHub.', icon: 'GitBranch' },
  { title: 'LinkedIn Optimization', desc: 'We optimize your LinkedIn to attract recruiters and opportunities.', icon: 'Linkedin' },
  { title: 'ATS Resume', desc: 'Get an ATS-friendly resume that passes automated screening.', icon: 'FileText' },
  { title: 'Mock Interviews', desc: 'Practice interviews with feedback until you are interview-ready.', icon: 'Users' },
  { title: 'Career Mentorship', desc: '1-on-1 guidance from instructors who work in the industry.', icon: 'Compass' },
  { title: 'Internship Guidance', desc: 'We help you land and succeed in internships and entry roles.', icon: 'GraduationCap' },
  { title: 'GCC Career Preparation', desc: 'Specialized prep for Gulf-region data and AI roles.', icon: 'Plane' },
  { title: 'Freelancing Guidance', desc: 'Learn to find, pitch, and deliver freelance data projects.', icon: 'DollarSign' },
  { title: 'Lifetime Community', desc: 'Join a growing community of alumni and professionals.', icon: 'UsersRound' },
  { title: 'Certificate Verification', desc: 'Every certificate is verifiable online — trusted by employers.', icon: 'BadgeCheck' },
];

export const learningJourney = [
  { step: 'Learn Concepts', icon: 'BookOpen' },
  { step: 'Hands-on Practice', icon: 'Keyboard' },
  { step: 'Industry Projects', icon: 'Briefcase' },
  { step: 'Portfolio Development', icon: 'FolderGit2' },
  { step: 'Deployment', icon: 'Rocket' },
  { step: 'Interview Preparation', icon: 'Users' },
  { step: 'Career Success', icon: 'Trophy' },
];

export const ourPromise = [
  'Live Coding', 'Hands-on Labs', 'Assignments', 'Code Reviews',
  'Capstone Projects', 'Business Case Studies', 'Real Datasets',
  'Industry Mentorship', 'Career Coaching', 'GitHub Portfolio',
  'LinkedIn Branding', 'ATS Resume', 'Interview Preparation',
];

export const aiSolutions = [
  { title: 'AI Automation', desc: 'Automate repetitive workflows with intelligent agents and scripts.', icon: 'Workflow' },
  { title: 'Machine Learning', desc: 'Custom ML models for prediction, classification, and recommendation.', icon: 'BrainCircuit' },
  { title: 'Dashboard Development', desc: 'Executive dashboards that turn data into decisions.', icon: 'LayoutDashboard' },
  { title: 'Business Intelligence', desc: 'End-to-end BI — from data pipeline to boardroom report.', icon: 'TrendingUp' },
  { title: 'Data Engineering', desc: 'Robust pipelines, warehousing, and data infrastructure.', icon: 'Database' },
  { title: 'Predictive Analytics', desc: 'Forecast demand, churn, risk, and revenue with predictive models.', icon: 'LineChart' },
  { title: 'AI Chatbots', desc: 'Conversational AI for support, sales, and internal ops.', icon: 'MessageSquare' },
  { title: 'Computer Vision', desc: 'Image and video intelligence for inspection and analytics.', icon: 'Eye' },
  { title: 'Generative AI', desc: 'LLM-powered solutions tailored to your business.', icon: 'Sparkles' },
  { title: 'Custom Software', desc: 'Data-driven web apps built with Python, Flask, and Streamlit.', icon: 'Code2' },
];

export const projects = [
  { title: 'Sales Dashboard', category: 'Business Intelligence', desc: 'Interactive executive sales performance dashboard with drill-downs and KPIs.', icon: 'LayoutDashboard', tags: ['Power BI', 'DAX', 'SQL'] },
  { title: 'Healthcare Analytics', category: 'Healthcare', desc: 'Patient outcome analysis and hospital performance metrics.', icon: 'HeartPulse', tags: ['Python', 'Pandas', 'Tableau'] },
  { title: 'Retail Dashboard', category: 'Retail', desc: 'Retail sales, inventory, and customer segmentation dashboard.', icon: 'ShoppingCart', tags: ['Tableau', 'SQL'] },
  { title: 'Customer Churn', category: 'Machine Learning', desc: 'Predict which customers are likely to churn and why.', icon: 'UserMinus', tags: ['scikit-learn', 'Python'] },
  { title: 'Recommendation Engine', category: 'Machine Learning', desc: 'Product recommendation system using collaborative filtering.', icon: 'Sparkles', tags: ['Python', 'ML'] },
  { title: 'Fraud Detection', category: 'Machine Learning', desc: 'Real-time transaction fraud detection model.', icon: 'ShieldAlert', tags: ['ML', 'Python'] },
  { title: 'HR Analytics', category: 'People Analytics', desc: 'Employee attrition, performance, and workforce analytics.', icon: 'Users', tags: ['Power BI', 'Python'] },
  { title: 'NLP Sentiment', category: 'NLP', desc: 'Customer sentiment analysis from reviews and feedback.', icon: 'MessageSquare', tags: ['NLP', 'Python'] },
  { title: 'Demand Forecasting', category: 'Forecasting', desc: 'Time-series demand forecasting for inventory planning.', icon: 'LineChart', tags: ['Forecasting', 'Python'] },
  { title: 'Computer Vision', category: 'Computer Vision', desc: 'Defect detection in manufacturing using image classification.', icon: 'Eye', tags: ['CV', 'Deep Learning'] },
];

export const blogPosts = [
  { title: 'How to Start a Career in Data Science in 2026', category: 'Career', excerpt: 'A practical roadmap from beginner to hired data scientist — no PhD required.', date: '2026-06-15', readTime: '8 min', author: 'Muhammad Rafay Shaikh' },
  { title: 'Power BI vs Tableau: Which Should You Learn?', category: 'Power BI', excerpt: 'A head-to-head comparison to help you choose the right BI tool for your career.', date: '2026-06-02', readTime: '6 min', author: 'DA8A Labs' },
  { title: 'Mastering SQL Window Functions', category: 'SQL', excerpt: 'The window functions every analyst must know, with real examples.', date: '2026-05-20', readTime: '10 min', author: 'DA8A Labs' },
  { title: 'Introduction to Machine Learning with Python', category: 'Machine Learning', excerpt: 'Build your first ML model with scikit-learn in under 30 minutes.', date: '2026-05-08', readTime: '12 min', author: 'DA8A Labs' },
  { title: '5 Python Libraries Every Data Scientist Should Know', category: 'Python', excerpt: 'Beyond Pandas — the libraries that power real-world data work.', date: '2026-04-25', readTime: '7 min', author: 'DA8A Labs' },
  { title: 'Building Your First AI Chatbot', category: 'AI', excerpt: 'A beginner-friendly guide to building a conversational AI assistant.', date: '2026-04-10', readTime: '9 min', author: 'DA8A Labs' },
  { title: 'Data Analytics for Business Decisions', category: 'Analytics', excerpt: 'How to turn raw data into decisions that move the needle.', date: '2026-03-28', readTime: '6 min', author: 'DA8A Labs' },
  { title: 'The Future of AI in Pakistan', category: 'Technology', excerpt: 'Why Pakistan is positioned to become a regional AI hub.', date: '2026-03-15', readTime: '11 min', author: 'Muhammad Rafay Shaikh' },
];

export const events = [
  { title: 'Free Demo Class: Data Science & AI Bootcamp', date: '2026-08-10', time: '6:00 PM PKT', type: 'Webinar', desc: 'Experience a live class and see how project-based learning works.' },
  { title: 'Workshop: Build Your First Power BI Dashboard', date: '2026-08-17', time: '5:00 PM PKT', type: 'Workshop', desc: 'A hands-on 2-hour workshop — leave with a working dashboard.' },
  { title: 'AI in Healthcare — Panel Discussion', date: '2026-08-24', time: '7:00 PM PKT', type: 'Panel', desc: 'Industry experts discuss AI applications in healthcare.' },
  { title: 'Career Day: Meet the Hiring Partners', date: '2026-09-01', time: '4:00 PM PKT', type: 'Career', desc: 'Connect with companies hiring data and AI professionals.' },
];

export const testimonials = [
  { name: 'Ayesha Khan', role: 'Data Analyst at Systems Limited', text: 'DA8A Labs transformed my career. The project-based approach meant I had a real portfolio before I graduated. I landed my first data role within a month.', rating: 5 },
  { name: 'Bilal Ahmed', role: 'BI Developer at Engro', text: 'The Power BI training was world-class. I went from zero to building executive dashboards that my team uses every day.', rating: 5 },
  { name: 'Sana Malik', role: 'ML Engineer at 10Pearls', text: 'The mentorship is what sets DA8A apart. Rafay sir personally reviewed my code and helped me prepare for interviews.', rating: 5 },
  { name: 'Hamza Raza', role: 'Data Scientist at Afiniti', text: 'I had tried online courses before — none compare. The live classes and real datasets made all the difference.', rating: 5 },
  { name: 'Fatima Zahra', role: 'Analytics Consultant', text: 'The career support is incredible — LinkedIn optimization, ATS resume, mock interviews. I felt fully prepared.', rating: 5 },
  { name: 'Usman Tariq', role: 'Freelance Data Analyst', text: 'The freelancing guidance helped me land my first international clients. I now work fully remote.', rating: 5 },
];

export const corporateIndustries = [
  { name: 'Banking', icon: 'Landmark', desc: 'Risk analytics, fraud detection, and customer intelligence.' },
  { name: 'Healthcare', icon: 'HeartPulse', desc: 'Patient analytics, operational efficiency, and outcomes.' },
  { name: 'Telecom', icon: 'Radio', desc: 'Churn prediction, network analytics, and customer segmentation.' },
  { name: 'Retail', icon: 'ShoppingCart', desc: 'Sales analytics, inventory optimization, and demand forecasting.' },
  { name: 'Manufacturing', icon: 'Factory', desc: 'Predictive maintenance, quality control, and supply chain.' },
  { name: 'Government', icon: 'Building2', desc: 'Public-sector data modernization and analytics enablement.' },
];

export const corporatePrograms = [
  { title: 'Corporate AI', desc: 'AI strategy and implementation training for leadership and teams.', icon: 'BrainCircuit' },
  { title: 'Power BI for Teams', desc: 'Enable your team to build and maintain BI dashboards.', icon: 'LayoutDashboard' },
  { title: 'Python for Business', desc: 'Python training tailored to your team\'s data workflows.', icon: 'Code2' },
  { title: 'Executive Analytics', desc: 'Data-driven decision-making for executives and managers.', icon: 'TrendingUp' },
  { title: 'Business Intelligence', desc: 'End-to-end BI enablement for your organization.', icon: 'BarChart3' },
  { title: 'Customized Workshops', desc: 'Tailored workshops designed around your business problems.', icon: 'Wrench' },
];

export const researchAreas = [
  { title: 'Applied Machine Learning', desc: 'Practical ML research with real-world industry datasets and constraints.', icon: 'BrainCircuit' },
  { title: 'Natural Language Processing', desc: 'Urdu and multi-language NLP, sentiment, and conversational AI.', icon: 'MessageSquare' },
  { title: 'Computer Vision', desc: 'Vision systems for healthcare, manufacturing, and retail.', icon: 'Eye' },
  { title: 'Predictive Analytics', desc: 'Forecasting and decision intelligence for enterprises.', icon: 'LineChart' },
  { title: 'Generative AI', desc: 'LLM applications, RAG systems, and domain-specific AI.', icon: 'Sparkles' },
  { title: 'AI for Social Impact', desc: 'AI research applied to healthcare, education, and public services.', icon: 'HeartHandshake' },
];

export const careerOpenings = [
  { title: 'Data Science Instructor', type: 'Full-time', location: 'Karachi / Remote', desc: 'Teach and mentor the next generation of data professionals.' },
  { title: 'Machine Learning Intern', type: 'Internship', location: 'Remote', desc: 'Work on real ML projects alongside our research team.' },
  { title: 'AI Solutions Engineer', type: 'Full-time', location: 'Karachi', desc: 'Build and deploy AI solutions for enterprise clients.' },
  { title: 'BI Developer', type: 'Contract', location: 'Hybrid', desc: 'Develop Power BI and Tableau dashboards for corporate clients.' },
  { title: 'Content & Curriculum Developer', type: 'Part-time', location: 'Remote', desc: 'Design and maintain curriculum for our courses.' },
  { title: 'Community & Career Manager', type: 'Full-time', location: 'Karachi', desc: 'Manage community, events, and career services.' },
];
