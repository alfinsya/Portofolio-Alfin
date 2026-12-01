/** Curated from the owner-supplied intake. Demo samples are not project results. */
export const projectFilters = [
  "All",
  "Software Engineering",
  "AI & Machine Learning",
  "Data Analytics",
  "Embedded / Cloud",
] as const;
export type ProjectFilter = (typeof projectFilters)[number];
export type ProjectKind =
  | "web"
  | "mona"
  | "ai"
  | "sentiment"
  | "software"
  | "media"
  | "portal"
  | "nlp"
  | "ml"
  | "embedded"
  | "cloud"
  | "tasks";
export type Project = {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  groups: ProjectFilter[];
  kind: ProjectKind;
  status: string;
  organization: string;
  period: string | null;
  summary: string;
  description: string;
  problem: string;
  contribution: string;
  approach: { title: string; description: string }[];
  focus: string[];
  tools: string[];
  outcome: string;
  limitations: string;
  featured: boolean;
  visualLabel: string;
  screenshot: string | null;
  screenshots?: string[];
  screenshotAlt: string;
  liveUrl: string | null;
  repositoryUrl: string | null;
};
type ProjectInput = Omit<
  Project,
  | "number"
  | "screenshot"
  | "screenshotAlt"
  | "liveUrl"
  | "repositoryUrl"
  | "visualLabel"
>;

const entries: ProjectInput[] = [
  {
    id: "web-analytics-engineering",
    title: "Netmonk Web Analytics — Feature Development & Data Integration",
    shortTitle: "Web Analytics Engineering",
    category: "Software Engineering / Product Development",
    groups: ["Software Engineering"],
    kind: "software",
    featured: true,
    status: "Ongoing · mixed implementation stages",
    organization: "Telkom Indonesia — Netmonk",
    period: "Aug — Nov 2026",
    summary: "Improving the reliability of analytics workflows.",
    description:
      "Contributed to analytics product features, data-source workflows, dashboard behavior, and software testing within a shared product team. The work covered GA4 data-source behavior, query workflows, widget consistency, and AI-assisted analytical experiences.",
    problem:
      "Dashboard creators need dependable data connections and consistent filters, queries, and visual results.",
    contribution:
      "As a Project Manager Intern and technical product contributor, I investigated GA4 and SQL widget issues, mapped feature labels, proposed and tested fixes, and reviewed dashboard behavior with the product team.",
    approach: [
      {
        title: "Reproduce & scope",
        description:
          "Examined UI behavior, source queries, and expected results against product requirements.",
      },
      {
        title: "Investigate the system",
        description:
          "Traced data-source configuration, query behavior, and validation errors across the application.",
      },
      {
        title: "Validate & collaborate",
        description:
          "Reviewed local test output and dashboard behavior with the team, including CI and security findings.",
      },
    ],
    focus: [
      "Web applications",
      "Data integration",
      "Debugging",
      "Quality assurance",
      "Engineering collaboration",
    ],
    tools: ["GA4", "SQL", "Git / GitLab", "VS Code", "Software Testing"],
    outcome:
      "Source-mapping rules, query and dashboard fixes, locally tested enhancements, and investigation notes supported more consistent analytics configuration.",
    limitations:
      "Individual changes have different implementation and testing states. Production release and exact module ownership are not confirmed; the existing product and infrastructure are team work.",
  },
  {
    id: "ai-insight-builder",
    title: "AI Insight Builder — Structured Data Analysis Workflow",
    shortTitle: "AI Insight Builder",
    category: "AI Product Development / Analytics Workflows",
    groups: ["Software Engineering", "AI & Machine Learning"],
    kind: "ai",
    featured: true,
    status: "Internal prototype · under development",
    organization: "Telkom Indonesia — Netmonk",
    period: "Oct — Nov 2026",
    summary: "From an analytical question to a reviewable workflow.",
    description:
      "Contributed to an AI-assisted workspace that structures analytical tasks from business understanding to dashboard creation. The local prototype includes staged work, query evidence, saved progress, and human review, editing, approval, and retry behaviors.",
    problem:
      "An open-ended AI response needs context, source evidence, and reviewable steps before it can support analytical decisions.",
    contribution:
      "As a Project Manager Intern and AI feature contributor, I iterated the staged experience, worked on local workflow improvements, and reviewed tested behavior and failure scenarios in a shared product repository.",
    approach: [
      {
        title: "Structure the journey",
        description:
          "Organized business questions, source exploration, profiling, KPIs, analysis, interpretation, planning, and dashboard drafting.",
      },
      {
        title: "Make work reviewable",
        description:
          "Worked on evidence handling, draft persistence, and edit, retry, and approval behaviors.",
      },
      {
        title: "Test the boundaries",
        description:
          "Reviewed local UI and backend results and identified remaining provider and data-source integration gaps.",
      },
    ],
    focus: [
      "AI product UX",
      "Evidence handling",
      "Multi-stage workflows",
      "Human review",
      "Testability",
    ],
    tools: [
      "Analytical Workflow Design",
      "Software Testing",
      "Git / GitLab",
      "VS Code",
      "Codex",
    ],
    outcome:
      "A locally developed staged workspace with reviewable analytical tasks and test observations. The structured process makes drafts easier to inspect and refine.",
    limitations:
      "Live provider and data-source integration, production deployment, and model quality have not been verified. The illustration does not call an AI provider or access internal data.",
  },
  {
    id: "forsight",
    title: "Forsight — Media Monitoring & Sentiment Analysis System",
    shortTitle: "Forsight",
    category: "Web Application / Applied NLP",
    groups: ["Software Engineering", "AI & Machine Learning"],
    kind: "media",
    featured: true,
    status: "Internship development · release unconfirmed",
    organization: "Perum Perhutani",
    period: "Jan — Jun 2026",
    summary: "Making public media signals easier to understand.",
    description:
      "During my Perhutani internship, I worked on Forsight, a system for monitoring digital media content and analyzing public sentiment. The project connected web application development with a practical information-analysis use case.",
    problem:
      "Media coverage and public opinion across digital sources are difficult to consolidate and review manually.",
    contribution:
      "As an IT Infrastructure & Digital Systems Intern, I contributed to developing the media-monitoring and sentiment-analysis system. Exact module ownership and the wider team distribution are not documented.",
    approach: [
      {
        title: "Understand monitoring needs",
        description:
          "Considered how collecting media coverage could support communications stakeholders.",
      },
      {
        title: "Develop application workflows",
        description:
          "Worked on organizing digital media monitoring and sentiment analysis in a web application.",
      },
      {
        title: "Review the output",
        description:
          "Explored the functional monitoring use case; detailed test and production records remain to be collected.",
      },
    ],
    focus: [
      "Web applications",
      "Media monitoring",
      "Sentiment analysis",
      "Information organization",
    ],
    tools: ["Web Development", "Sentiment Analysis"],
    outcome:
      "The Forsight development project is documented in my internship experience. It was designed to support a more structured review of coverage and public opinion.",
    limitations:
      "The framework, database, NLP implementation, deployment status, and measured impact are not confirmed. No internal company interface or data is reproduced.",
  },
  {
    id: "news-portal-websites",
    title: "News Portal Website Development — Perhutani",
    shortTitle: "News Portal Websites",
    category: "Web Development / Content Platforms",
    groups: ["Software Engineering"],
    kind: "portal",
    featured: true,
    status: "Internship development · live status unconfirmed",
    organization: "Perum Perhutani",
    period: "Jan — Jun 2026",
    summary: "Developing websites for digital information access.",
    description:
      "Contributed to developing a collection of 35 news portal websites during my Perhutani internship, supporting digital content distribution and online presence.",
    problem:
      "Publishing information across multiple web properties requires organized page structures and repeatable content workflows.",
    contribution:
      "Contributed to portal website development as an IT Infrastructure & Digital Systems Intern. The wider team handled content strategy and operations; I do not claim independent authorship of every site.",
    approach: [
      {
        title: "Clarify content needs",
        description:
          "Aligned website work with digital information distribution.",
      },
      {
        title: "Develop portal websites",
        description:
          "Contributed to implementation across the collection of news portals.",
      },
      {
        title: "Document the collection",
        description:
          "The site list and per-site contribution details still need supporting documentation.",
      },
    ],
    focus: [
      "Web development",
      "Multi-site consistency",
      "Content platforms",
      "Navigation",
    ],
    tools: ["Web Development", "Content Workflows"],
    outcome:
      "My internship CV records work on 35 news portal websites. This count describes the scope of sites worked on, rather than a traffic, SEO, or revenue result.",
    limitations:
      "Exact frameworks, CMS features, hosting, individual site ownership, and current live availability are not confirmed. Public URLs and approved screenshots have not been supplied.",
  },
  {
    id: "youtube-sentiment-analysis",
    title: "Lexicon-Based Sentiment Analysis of YouTube Comments",
    shortTitle: "YouTube Sentiment Analysis",
    category: "Python / NLP / Data Analytics",
    groups: ["AI & Machine Learning", "Data Analytics"],
    kind: "nlp",
    featured: true,
    status: "Academic analysis",
    organization: "Universitas Pendidikan Indonesia",
    period: null,
    summary: "A transparent, rule-based approach to text sentiment.",
    description:
      "Collected public YouTube comments through the YouTube Data API and applied Indonesian-language preprocessing and InSet lexicon scoring to explore audience sentiment.",
    problem:
      "Large sets of free-text comments are difficult to interpret manually. A transparent text-processing workflow helps explore polarity and themes.",
    contribution:
      "Implemented comment collection, preprocessing, polarity scoring, and interpretation in an academic project. Solo or team attribution is not yet documented.",
    approach: [
      {
        title: "Collect comments",
        description:
          "Used the YouTube Data API to acquire comment text for analysis.",
      },
      {
        title: "Normalize the text",
        description:
          "Applied case folding, informal-word normalization, and stopword removal.",
      },
      {
        title: "Score & interpret",
        description:
          "Applied InSet positive and negative word weights and summarized sentiment patterns.",
      },
    ],
    focus: [
      "API collection",
      "Text normalization",
      "Lexicon scoring",
      "Sentiment interpretation",
    ],
    tools: ["Python", "Pandas", "NumPy", "YouTube Data API", "InSet Lexicon"],
    outcome:
      "An academic sentiment-analysis workflow and exploratory interpretation demonstrating a practical Python text-processing pipeline.",
    limitations:
      "Corpus size, final result values, and a public notebook are not available. Lexicon scoring has context and sarcasm limitations; no benchmarked accuracy is claimed.",
  },
  {
    id: "customer-churn-prediction",
    title: "Telecom Customer Churn Prediction with Machine Learning",
    shortTitle: "Customer Churn Prediction",
    category: "Machine Learning / Classification",
    groups: ["AI & Machine Learning", "Data Analytics"],
    kind: "ml",
    featured: true,
    status: "Academic model evaluation",
    organization: "Universitas Pendidikan Indonesia",
    period: null,
    summary: "From telecom data to churn-risk classification.",
    description:
      "Applied an end-to-end machine-learning workflow to telecom customer churn data: exploratory analysis, preprocessing, imbalance treatment, comparative training, and model evaluation.",
    problem:
      "Class imbalance and mixed customer features make churn classification difficult to evaluate fairly.",
    contribution:
      "Worked on data exploration, encoding and scaling, imbalance handling, and comparative model training and evaluation in an academic context. Collaboration details are not confirmed.",
    approach: [
      {
        title: "Explore & prepare",
        description:
          "Examined churn patterns and prepared categorical and numerical features.",
      },
      {
        title: "Train & compare",
        description:
          "Used SMOTE and compared classifiers including Logistic Regression, KNN, Decision Tree, Random Forest, SVC, and XGBoost.",
      },
      {
        title: "Evaluate predictions",
        description:
          "Compared classification performance and cross-validation behavior in the academic experiment.",
      },
    ],
    focus: [
      "Classification",
      "EDA",
      "Feature preparation",
      "SMOTE",
      "Model evaluation",
    ],
    tools: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "SMOTE",
      "K-Fold Cross-Validation",
    ],
    outcome:
      "A comparative model-evaluation workflow and academic report or presentation. The work developed practical experience in preparing data and comparing classifiers.",
    limitations:
      "Final accuracy, train/test details, and leakage controls require the original notebook. No score, production service, or real-world churn reduction is claimed.",
  },
  {
    id: "web-analytics",
    title: "Web Analytics User Activity & Product Monitoring Dashboard",
    shortTitle: "Product Activity Analytics",
    category: "Product Analytics / Dashboard Engineering",
    groups: ["Data Analytics"],
    kind: "web",
    featured: true,
    status: "Developed & tested · coverage limited",
    organization: "Telkom Indonesia — Netmonk",
    period: "Oct — Nov 2026",
    summary: "Understanding how a product is actually used.",
    description:
      "Contributed to weekly monitoring views combining product access activity, user events, and selected GA4 indicators. The work involved source exploration, KPI definitions, queries, widgets, and documentation of mapping and coverage limitations.",
    problem:
      "The product team needed a reliable way to review adoption, logins, and feature usage without manually compiling several sources.",
    contribution:
      "As a Project Manager Intern with hands-on dashboard contributions, I analyzed source schemas, defined weekly KPIs, built and reviewed queries, tested filters and visualizations, and investigated GA4 feature mappings.",
    approach: [
      {
        title: "Scope questions & KPIs",
        description:
          "Identified weekly questions about user activity, login frequency, and adoption.",
      },
      {
        title: "Profile sources & validate",
        description:
          "Reviewed PostgreSQL and GA4 definitions, mapping constraints, and snapshot coverage.",
      },
      {
        title: "Design & test views",
        description:
          "Prepared and validated activity, login, and usage views against accessible data.",
      },
    ],
    focus: [
      "Product usage",
      "SQL / GA4",
      "KPI definitions",
      "Data quality",
      "Dashboard UX",
    ],
    tools: [
      "SQL",
      "PostgreSQL",
      "Google Analytics 4",
      "Dashboard Configuration",
      "Data Validation",
    ],
    outcome:
      "Working query and dashboard configurations, activity-report views, and documented source limitations supported structured internal usage reviews.",
    limitations:
      "Full route coverage, cross-source user identity mapping, and public release are not confirmed. Internal activity counts and user records are not published.",
  },
  {
    id: "mona-hi",
    title: "MONA HI & MONA Prime Chatbot Performance Monitoring",
    shortTitle: "Conversational AI Analytics",
    category: "AI Product Analytics / Dashboards",
    groups: ["Data Analytics"],
    kind: "mona",
    featured: true,
    status: "HI developed · Prime adaptation in progress",
    organization: "Telkom Indonesia — Netmonk / MONA",
    period: "Oct — Nov 2026",
    summary: "Making chatbot performance understandable.",
    description:
      "Worked on weekly MONA HI monitoring across channel traffic, active and returning users, dialogue activity, and retention observations. Adapted relevant queries for MONA Prime while keeping results tied to observed date ranges.",
    problem:
      "The chatbot team needed consistent reporting on interactions, channel distribution, engagement, and dialogue behavior.",
    contribution:
      "Built and revised MongoDB pipelines, scoped bot and date filters, checked channel and cohort counts, and supported Prime dashboard adaptation as a Project Manager Intern and analytics contributor.",
    approach: [
      {
        title: "Define the reporting scope",
        description:
          "Selected bot, time range, user and conversation KPIs, and channel breakdowns.",
      },
      {
        title: "Aggregate & validate",
        description:
          "Built MongoDB aggregations for channel, dialogue, user, and retention perspectives.",
      },
      {
        title: "Compare reporting views",
        description:
          "Prepared monitoring widgets and checked Prime query adaptations and consistency.",
      },
    ],
    focus: [
      "MongoDB aggregation",
      "Chatbot analytics",
      "Dialogue activity",
      "Retention",
      "Date scoping",
    ],
    tools: [
      "MongoDB",
      "Aggregation Pipelines",
      "Dashboard Configuration",
      "Reporting",
    ],
    outcome:
      "Weekly analysis queries, channel and dialogue visualizations, reporting insights, and Prime filter adaptations. HI monitoring was developed and used as a reference; Prime work remained in progress.",
    limitations:
      "Release status varies by feature. Response-time and error-rate definitions depend on available fields; observed retention is not a forecast. No private operational figures are published.",
  },
  {
    id: "fire-prediction-hdbms",
    title:
      "Real-Time Fire Prediction System Using IoT and Machine Learning (HDBMS Approach)",
    shortTitle: "Fire Prediction · IoT & ML",
    category: "IoT / Machine Learning / Dynamic Model Selection",
    groups: ["AI & Machine Learning", "Embedded / Cloud"],
    kind: "embedded",
    featured: true,
    status: "Research prototype · model evaluation",
    organization: "IoT & machine-learning project",
    period: null,
    summary: "From multi-sensor readings to dynamic fire-risk prediction.",
    description:
      "Developed a real-time fire prediction system combining smoke, temperature, and humidity sensor data with machine learning. Sensor readings were sent to ThingSpeak for cloud monitoring and analysis. A Hybrid Dynamic Best Model Selection (HDBMS) approach dynamically selected a suitable model from several evaluated classifiers.",
    problem:
      "Fire-risk prediction from multiple sensors needs a way to compare model behavior and account for noisy readings that can occur in real-world sensing conditions.",
    contribution:
      "Integrated multi-sensor IoT data with a cloud-based monitoring workflow and worked on preprocessing, feature selection, hyperparameter tuning, comparative model evaluation, and robustness testing. Team composition and individual module ownership have not been supplied.",
    approach: [
      {
        title: "Connect sensors to the cloud",
        description:
          "Transmitted smoke, temperature, and humidity readings to ThingSpeak for real-time monitoring and analysis.",
      },
      {
        title: "Prepare data & compare models",
        description:
          "Performed preprocessing, feature selection, and hyperparameter tuning. Evaluated Random Forest, Logistic Regression, Support Vector Classifier, Decision Tree, and Gaussian Naive Bayes.",
      },
      {
        title: "Select dynamically & test robustness",
        description:
          "Applied HDBMS for dynamic model selection and introduced Gaussian noise to test robustness under simulated real-world sensor conditions.",
      },
    ],
    focus: [
      "Multi-sensor IoT",
      "ThingSpeak integration",
      "Dynamic model selection",
      "Feature selection",
      "Robustness testing",
    ],
    tools: [
      "ThingSpeak",
      "HDBMS",
      "Random Forest",
      "Logistic Regression",
      "SVC",
      "Decision Tree",
      "Gaussian Naive Bayes",
    ],
    outcome:
      "A sensor-to-cloud fire prediction workflow with comparative classifier evaluation, dynamic selection through HDBMS, and robustness experiments using Gaussian noise.",
    limitations:
      "Final evaluation scores, dataset size, sensor components, source code, and original project images have not been supplied. No accuracy figure, field deployment, or certified fire-safety performance is claimed.",
  },
  {
    id: "voice-of-customer",
    title: "Voice of Customer & Sentiment Analysis — Analytical Support",
    shortTitle: "Voice of Customer Insights",
    category: "Collaborative Analytical Support",
    groups: ["Data Analytics"],
    kind: "sentiment",
    featured: false,
    status: "Collaborative support · scope limited",
    organization: "Telkom Indonesia — Netmonk",
    period: "Nov 2026",
    summary: "Turning feedback into understandable themes.",
    description:
      "Supported a teammate with sentiment interpretation and insight framing for Voice of Customer feedback. This case describes analytical assistance within team work.",
    problem:
      "Unstructured customer feedback needs careful contextual interpretation before it informs product decisions.",
    contribution:
      "Assisted a teammate with sentiment analysis and framing insights. Core system implementation and data ownership remain with the team.",
    approach: [
      {
        title: "Understand the context",
        description:
          "Clarified the categories and kinds of questions in the feedback.",
      },
      {
        title: "Review themes",
        description:
          "Helped interpret positive, neutral, and negative patterns.",
      },
      {
        title: "Frame insights",
        description:
          "Supported summaries for product understanding without reproducing customer records.",
      },
    ],
    focus: [
      "Text analytics",
      "Qualitative insights",
      "Collaboration",
      "Responsible interpretation",
    ],
    tools: ["Sentiment Analysis", "AI-Assisted Analysis"],
    outcome:
      "Analytical assistance and insight concepts for a collaborative feedback-review effort.",
    limitations:
      "Final deliverables and the implementation scope are not independently documented. No deployed NLP model, individual system ownership, or measured accuracy is claimed.",
  },
  {
    id: "autonomous-arduino-robot",
    title: "Autonomous Obstacle-Avoiding Robot Car Using Arduino",
    shortTitle: "Autonomous Arduino Robot",
    category: "Embedded Software / Robotics",
    groups: ["Embedded / Cloud"],
    kind: "embedded",
    featured: false,
    status: "Academic prototype · built & tested",
    organization: "Universitas Pendidikan Indonesia",
    period: null,
    summary: "From sensor readings to autonomous motion.",
    description:
      "Built an Arduino Uno robot-car prototype using an ultrasonic sensor, a motor driver, and two DC motors. Programmed forward, turning, and reversing behavior based on obstacle distance.",
    problem:
      "A mobile robot needs timely sensor feedback and predictable motor decisions to avoid obstacles.",
    contribution:
      "Worked on circuit design, sensor and motor integration, Arduino control logic, functional testing, and debugging in an academic project.",
    approach: [
      {
        title: "Connect the hardware",
        description: "Wired the Arduino, sensor, driver, and motors.",
      },
      {
        title: "Program motion decisions",
        description:
          "Used distance readings to control forward, turning, and reverse movement.",
      },
      {
        title: "Test behavior",
        description: "Checked sensor and motor response as obstacles changed.",
      },
    ],
    focus: [
      "Embedded control",
      "Sensor integration",
      "C/C++",
      "Functional testing",
    ],
    tools: [
      "Arduino Uno",
      "Arduino C/C++",
      "Ultrasonic Sensor",
      "Motor Driver",
    ],
    outcome:
      "A working obstacle-avoiding robot-car prototype demonstrating software and hardware integration.",
    limitations:
      "Code, schematics, and original media have not been supplied. No navigation success rate, SLAM, or computer-vision capability is claimed.",
  },
  {
    id: "house-price-prediction",
    title: "House Price Prediction Using Machine Learning",
    shortTitle: "House Price Prediction",
    category: "Machine Learning / Regression",
    groups: ["AI & Machine Learning"],
    kind: "ml",
    featured: false,
    status: "Academic model comparison",
    organization: "Universitas Pendidikan Indonesia",
    period: null,
    summary: "Comparing regression models through their errors.",
    description:
      "Explored housing data, handled missing values, engineered and encoded features, and compared regression models using standard error metrics and cross-validation.",
    problem:
      "Property values depend on many numerical and categorical features, requiring careful preparation and evaluation.",
    contribution:
      "Worked on data exploration, preprocessing, model training, and evaluation in an academic machine-learning project.",
    approach: [
      {
        title: "Explore & preprocess",
        description:
          "Examined housing features, missing values, and transformations.",
      },
      {
        title: "Train baselines",
        description: "Compared linear, tree, and ensemble regression models.",
      },
      {
        title: "Evaluate & tune",
        description:
          "Used MAE, RMSE, and R² with cross-validation and hyperparameter tuning.",
      },
    ],
    focus: [
      "Regression",
      "Feature engineering",
      "Error metrics",
      "Cross-validation",
    ],
    tools: ["Python", "Pandas", "NumPy", "Scikit-learn"],
    outcome:
      "An academic regression workflow comparing Linear Regression, Decision Tree, Random Forest, and Gradient Boosting.",
    limitations:
      "Final scores, model ranking, dataset version, and the original notebook are not available. No published prediction service is claimed.",
  },
  {
    id: "cloud-infrastructure-labs",
    title: "Cloud Computing & Infrastructure Deployment Labs",
    shortTitle: "Cloud Infrastructure Labs",
    category: "Cloud / Infrastructure Fundamentals",
    groups: ["Embedded / Cloud"],
    kind: "cloud",
    featured: false,
    status: "Guided hands-on learning",
    organization: "Google Cloud Skills Boost",
    period: null,
    summary: "Learning the infrastructure behind software systems.",
    description:
      "Practiced provisioning virtual machines, configuring firewalls and cloud networks, and setting up load balancing through guided Google Cloud labs.",
    problem:
      "Understanding compute and networking foundations helps explain how software is hosted and accessed.",
    contribution:
      "Followed guided exercises using Cloud Shell and the gcloud CLI, and reviewed the behavior of the configured resources.",
    approach: [
      {
        title: "Provision compute",
        description:
          "Practiced virtual-machine and compute-resource workflows.",
      },
      {
        title: "Configure networking",
        description:
          "Worked with firewalls, cloud networking, and network and application load balancing.",
      },
      {
        title: "Check service behavior",
        description:
          "Reviewed lab results and concepts of availability and application delivery.",
      },
    ],
    focus: ["Cloud compute", "Networking", "Application delivery", "Learning"],
    tools: [
      "Google Cloud",
      "Cloud Shell",
      "gcloud CLI",
      "Compute Engine",
      "Load Balancing",
    ],
    outcome:
      "Hands-on lab exercises and related learning records that developed familiarity with cloud infrastructure tooling.",
    limitations:
      "This is guided learning, not professional DevOps or production operations. No enterprise deployment or professional cloud certification is claimed.",
  },
  {
    id: "esp32-smart-door-lock",
    title: "Smart Door Lock Based on ESP32",
    shortTitle: "ESP32 Smart Door Lock",
    category: "Embedded Software / IoT",
    groups: ["Embedded / Cloud"],
    kind: "embedded",
    featured: false,
    status: "Academic prototype · functional testing",
    organization: "Universitas Pendidikan Indonesia",
    period: null,
    summary: "Turning embedded logic into a physical interaction.",
    description:
      "Designed and tested an ESP32-based door-lock prototype integrating sensor inputs, actuators, and embedded control logic.",
    problem:
      "A physical access prototype needs predictable coordination between input events and the lock mechanism.",
    contribution:
      "Worked on the control mechanism, software and hardware integration, and functional checks as described in my academic project record.",
    approach: [
      {
        title: "Define the interaction",
        description: "Set out sensor-to-actuator behavior.",
      },
      {
        title: "Integrate the prototype",
        description:
          "Connected ESP32 control logic with sensors and actuators.",
      },
      {
        title: "Check expected states",
        description: "Tested system response and lock behavior.",
      },
    ],
    focus: ["ESP32", "Control logic", "Sensor integration", "Prototyping"],
    tools: ["ESP32", "Sensors", "Actuators", "Embedded Programming"],
    outcome:
      "An academic smart-door-lock prototype demonstrating software and hardware integration.",
    limitations:
      "Exact components, protocols, and test conditions need documentation. No RFID, biometrics, cloud control, certified security, or field deployment is claimed.",
  },
  {
    id: "java-to-do-app",
    title: "Java GUI To-Do List Application",
    shortTitle: "Java To-Do App",
    category: "Java / Desktop Application",
    groups: ["Software Engineering"],
    kind: "tasks",
    featured: false,
    status: "Academic application",
    organization: "Universitas Pendidikan Indonesia",
    period: null,
    summary: "Practicing interactive software through a task manager.",
    description:
      "Created a Java desktop GUI for adding tasks, removing completed items, and clearing a task list. Used methods to separate task logic and interface interactions.",
    problem:
      "A small desktop application needs clear state changes and understandable task interactions.",
    contribution:
      "Wrote GUI interactions and task-management logic in an academic Java project. Team or individual attribution is not fully documented.",
    approach: [
      {
        title: "Define interactions",
        description: "Set up task input and a readable list.",
      },
      {
        title: "Implement state changes",
        description:
          "Added task creation, completion or removal, and clear actions.",
      },
      {
        title: "Test the task flows",
        description: "Checked expected behavior for simple GUI interactions.",
      },
    ],
    focus: ["Java", "GUI", "Application state", "Event handling"],
    tools: ["Java", "Swing / AWT Concepts", "UI Event Handling"],
    outcome:
      "A working academic desktop task-list application demonstrating foundational interactive programming.",
    limitations:
      "Source and screenshots have not been supplied. Persistent storage, cloud synchronization, and production distribution are not confirmed.",
  },
];

export const projects: Project[] = entries.map((entry, index) => ({
  ...entry,
  number: String(index + 1).padStart(2, "0"),
  visualLabel: entry.summary,
  screenshot: null,
  screenshotAlt: `Illustrative process for ${entry.shortTitle}`,
  liveUrl: null,
  repositoryUrl: null,
}));
