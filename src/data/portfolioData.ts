import {
  SkillCategory,
  ProjectCaseStudy,
  WorkExperience,
  Certification,
  Achievement,
  Education,
  GitHubStats,
} from '../types';

export const PERSONAL_INFO = {
  name: 'Pavani Yeddala',
  title: 'Data Analyst',
  tagline: 'Driving Impact Through Data',
  subTagline: 'Translating complex datasets into strategic business decisions with SQL, Python, Power BI, and statistical rigor.',
  narrativeQuote: 'I don\'t just build dashboards — I find the business question behind them.',
  location: 'Chennai, Tamil Nadu, India',
  email: 'pavaniyeddala13@gmail.com',
  linkedin: 'https://www.linkedin.com/in/pavaniyeddala',
  github: 'https://github.com/pavani1319',
  leetcode: 'https://leetcode.com/u/0OAMOGGCPl',
  avatarUrl: '/pavani-photo.jpg',
  resumeFileName: 'Pavani_Yeddala_Data_Analyst_Resume.pdf',
  bio: `Detail-oriented Computer Science student specializing in data analytics, with hands-on experience across the entire data lifecycle — from data extraction and cleaning to exploratory analysis, visualization, and executive reporting using SQL, Python, Power BI, and Excel. 

I focus on translating raw numbers into actionable decisions stakeholders can act on, rather than learning tools in isolation. My goal is to become a high-impact Data Analyst who enables organizations to make confident, data-backed strategic decisions.`,
  quickHighlights: [
    { label: 'Key Accuracy Achieved', value: '81.55%', subtext: 'In Customer Churn Model' },
    { label: 'Data Records Analyzed', value: '7,000+', subtext: 'Across Multi-Source Datasets' },
    { label: 'Completed Certifications', value: '6+', subtext: 'Google Cloud, SAP, AWS, Tata' },
    { label: 'Hackathon Track', value: 'Finalist', subtext: 'Anveshana2K26 (24-Hour STEM)' },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Programming & Analysis',
    description: 'Data manipulation, statistical analysis, and machine learning pipelines.',
    iconName: 'Code2',
    skills: [
      { name: 'Python', level: 90, tag: 'Core' },
      { name: 'Pandas', level: 92, tag: 'Data Prep' },
      { name: 'NumPy', level: 88, tag: 'Math' },
      { name: 'Matplotlib & Seaborn', level: 85, tag: 'Viz' },
      { name: 'Scikit-learn', level: 78, tag: 'ML' },
    ],
  },
  {
    title: 'Databases & Querying',
    description: 'Complex data retrieval, joins, aggregations, and window functions.',
    iconName: 'Database',
    skills: [
      { name: 'SQL', level: 92, tag: 'Core' },
      { name: 'Joins & Subqueries', level: 95, tag: 'Advanced' },
      { name: 'Aggregations & Group By', level: 95, tag: 'Reporting' },
      { name: 'CTEs (Common Table Expressions)', level: 88, tag: 'Optimization' },
      { name: 'Window Functions', level: 85, tag: 'Analytics' },
    ],
  },
  {
    title: 'BI & Visualization',
    description: 'Interactive dashboard engineering, data modeling, and reporting.',
    iconName: 'BarChart3',
    skills: [
      { name: 'Power BI', level: 90, tag: 'Primary BI' },
      { name: 'DAX Measures & Columns', level: 85, tag: 'Analytics' },
      { name: 'Data Modeling & Relationships', level: 88, tag: 'Schema' },
      { name: 'Excel (Pivot Tables & Lookups)', level: 92, tag: 'Reporting' },
      { name: 'Interactive KPI Tracking', level: 90, tag: 'UI' },
    ],
  },
  {
    title: 'Core Analytical Concepts',
    description: 'Methodologies to convert business questions into quantitative insights.',
    iconName: 'LineChart',
    skills: [
      { name: 'Exploratory Data Analysis (EDA)', level: 92 },
      { name: 'Data Cleaning & Preprocessing', level: 95 },
      { name: 'Statistical Analysis Basics', level: 82 },
      { name: 'Machine Learning Classification', level: 78 },
      { name: 'Data Pipeline Workflows', level: 85 },
    ],
  },
  {
    title: 'Business & Soft Skills',
    description: 'Communicating findings to non-technical stakeholders and business domain alignment.',
    iconName: 'BrainCircuit',
    skills: [
      { name: 'Business-Questions-First Approach', level: 95 },
      { name: 'Insight Storytelling & Reporting', level: 90 },
      { name: 'Cross-Functional Communication', level: 88 },
      { name: 'Problem-Solving Under Constraints', level: 92 },
    ],
  },
];

export const WORK_EXPERIENCES: WorkExperience[] = [
  {
    id: 'zyphotek-internship',
    role: 'Data Analytics Intern',
    company: 'Zyphotek Technology Solutions',
    platform: 'via Thozhil Global Internship Platform',
    location: 'Tamil Nadu, India (Remote)',
    period: 'May 2026 – June 2026',
    duration: '1 Month',
    type: 'Internship',
    responsibilities: [
      'Extracted, cleaned, and preprocessed multi-department student placement & internship datasets using Excel, Python (Pandas, NumPy), and SQL queries to eliminate anomalies.',
      'Designed and deployed an interactive Power BI dashboard tracking placement trends, internship completion rates, and support demand by academic department.',
      'Conducted statistical exploratory analysis to identify key patterns in placement participation across diverse student demographics and skill domains.',
      'Delivered strategic data-backed recommendations to management for optimizing targeted student support programs and career readiness workshops.',
      'Collaborated on end-to-end data pipelines covering extraction, transformation, analytical modeling, and executive dashboard visualization.',
    ],
    keyDeliverable: {
      title: 'Student Placement & Internship Analytics Dashboard',
      description: 'Built a Power BI decision-support system analyzing departmental support demand and placement trends.',
      projectId: 'student-placement-analytics',
    },
    certificateUrl: 'Zyphotek_Data_Analytics_Internship_Certificate.pdf',
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'customer-churn-prediction',
    title: 'Customer Churn Prediction',
    shortDescription: 'Uncovering the key drivers of customer attrition in telecom accounts using SQL, Python, and Logistic Regression.',
    category: 'Machine Learning',
    techStack: ['Python', 'SQL', 'Pandas', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
    problem: 'A telecom enterprise was suffering from unacceptably high customer turnover. Management lacked visibility into why customers were leaving and required a quantitative model to identify at-risk subscribers prior to contract expiration.',
    solution: 'Analyzed 7,043 customer account records. Applied SQL and Pandas for rigorous data scrubbing, missing value imputation, and feature engineering. Built and evaluated multiple classification models, selecting Logistic Regression for its high interpretability and accuracy.',
    keyImpactMetric: '81.55%',
    keyImpactLabel: 'Predictive Accuracy Flagging At-Risk Accounts',
    featured: true,
    repoUrl: 'https://github.com/pavani1319/Customer-Churn-Prediction',
    deliverableType: 'GitHub Repository',
    keyFeatures: [
      'Comprehensive EDA on 7,043 telecom customer accounts revealing key retention metrics',
      'Feature engineering targeting tenure, month-to-month contracts, electronic check payments, and tech support add-ons',
      'Logistic Regression classifier evaluated with Precision, Recall, ROC-AUC, and Confusion Matrix metrics',
      'Business recommendation framework translating model coefficients into contract incentive strategies',
    ],
    challenges: [
      'Handling class imbalance between churned vs retained customers without distorting feature importances',
      'Disentangling multi-collinear variables like total charges, monthly charges, and tenure',
    ],
    whatILearned: [
      'How to explain model coefficients (odds ratios) in clear business language to executive stakeholders',
      'The importance of prioritizing recall for churn models where false negatives carry higher cost than false positives',
    ],
    architectureSnippet: `import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report

# Clean & Prepare Dataset
df = pd.read_csv('telecom_churn.csv')
df['TotalCharges'] = pd.to_numeric(df['TotalCharges'], errors='coerce').fillna(0)

# Feature Encoding & Logistic Regression Model
X = pd.get_dummies(df.drop(['customerID', 'Churn'], axis=1), drop_first=True)
y = df['Churn'].apply(lambda x: 1 if x == 'Yes' else 0)

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
model = LogisticRegression(max_iter=1000)
model.fit(X_train, y_train)

y_pred = model.predict(X_test)
print(f"Accuracy: {accuracy_score(y_test, y_pred):.2%}")`,
    chartType: 'churn',
  },
  {
    id: 'sales-data-analysis-dashboard',
    title: 'Sales Data Analysis Dashboard',
    shortDescription: 'Interactive Power BI & SQL dashboard tracking revenue performance, regional metrics, and product KPIs in real time.',
    category: 'BI & Dashboards',
    techStack: ['Power BI', 'SQL', 'Excel', 'Python', 'DAX'],
    problem: 'Retail management lacked centralized, real-time visibility into daily sales performance, top-margin products, and underperforming sales regions, relying on fragmented static spreadsheets.',
    solution: 'Automated data ingestion with SQL queries, cleaned raw transaction records in Python, and engineered a high-impact Power BI dashboard with dynamic DAX measures for KPI tracking and trend forecasting.',
    keyImpactMetric: 'Real-Time',
    keyImpactLabel: 'Executive Revenue & Margin Visibility',
    featured: true,
    repoUrl: 'https://github.com/pavani1319/Sales-Data-Analysis-Dashboard',
    deliverableType: 'GitHub Repository',
    keyFeatures: [
      'SQL-driven data extraction with complex JOINs and GROUP BY aggregations',
      'Dynamic Power BI layout featuring high-level KPI cards (Total Revenue, Orders, Average Order Value)',
      'DAX measures calculating Year-over-Year (YoY) revenue growth and product margin ranks',
      'Interactive visual slicers for filtering by Region, Category, and Date range',
    ],
    challenges: [
      'Ensuring DAX measure calculations maintained low latency across large multi-table star schema models',
      'Standardizing inconsistent product names and currency fields across legacy Excel exports',
    ],
    whatILearned: [
      'Star schema data modeling principles (Fact vs Dimension tables) for optimal Power BI performance',
      'Designing visual hierarchy with clear contrast so non-technical directors grasp key insights in seconds',
    ],
    architectureSnippet: `// DAX Measure: Total Sales YTD
Total_Sales_YTD = TOTALYTD(SUM(SalesFact[Revenue]), CalendarTable[Date])

// DAX Measure: Sales Growth YoY %
Sales_Growth_YoY% = 
VAR CurrentSales = [Total_Sales_YTD]
VAR PriorSales = CALCULATE([Total_Sales_YTD], SAMEPERIODLASTYEAR(CalendarTable[Date]))
RETURN DIVIDE(CurrentSales - PriorSales, PriorSales, 0)`,
    chartType: 'sales',
  },
  {
    id: 'tata-retail-sales-analysis',
    title: 'Tata Retail Sales Analysis (Power BI)',
    shortDescription: 'Strategic retail analytics surfacing revenue growth channels and geographic expansion opportunities for leadership.',
    category: 'BI & Dashboards',
    techStack: ['Power BI', 'DAX', 'Data Modeling', 'Excel'],
    problem: 'Senior leadership at Tata retail needed data-driven insights on regional sales distribution, seasonal purchasing trends, and top customer segments to guide regional expansion strategy.',
    solution: 'Designed and presented a multi-page Power BI executive dashboard as part of the Tata x Forage Data Visualization Simulation, synthesizing thousands of sales records into clear narrative visuals.',
    keyImpactMetric: 'Top 10%',
    keyImpactLabel: 'Customer Segments Driving 68% Revenue',
    featured: true,
    repoUrl: 'https://github.com/pavani1319/Tata-Retail-Sales-Analysis-PowerBI',
    deliverableType: 'GitHub Repository',
    keyFeatures: [
      'Executive dashboard tailored specifically for C-suite decision makers',
      'Geographic revenue map pinpointing highest performing expansion markets',
      'Time-series forecasting identifying Q4 holiday order spikes',
      'Customer profitability matrix isolating top 10% high-value accounts',
    ],
    challenges: [
      'Filtering out anomalous outlier orders without losing valuable high-volume transaction context',
      'Formulating concise business narrative questions before creating each visualization chart',
    ],
    whatILearned: [
      'Executive communication techniques honed in the Tata x Forage Job Simulation',
      'Selecting chart types based on cognitive load: bar charts for comparisons, line graphs for continuous trends, maps for geography',
    ],
    architectureSnippet: `// DAX: High Value Customer Segment Filter
CustomerRankByRevenue = 
RANKX(ALL(CustomerDim[CustomerName]), [Total_Sales_YTD],, DESC, Dense)`,
    chartType: 'tata',
    relatedCertificateId: 'tata-forage-simulation',
  },
  {
    id: 'netflix-data-analysis',
    title: 'Netflix Content & Global Trends Analysis',
    shortDescription: 'Exploratory data analysis uncovering content addition trends, rating distributions, and genre patterns across 8,000+ titles.',
    category: 'Exploratory Analysis',
    techStack: ['Python', 'Pandas', 'Matplotlib', 'Seaborn', 'Jupyter'],
    problem: 'Streaming industry analysts need quantitative understanding of how Netflix expanded its content library over the last decade across TV shows vs Movies and global geographies.',
    solution: 'Executed end-to-end Python exploratory data analysis (EDA) on 8,800+ Netflix movies and TV shows, cleaning date strings, parsing cast/director lists, and generating insightful data visualizations.',
    keyImpactMetric: '8,800+',
    keyImpactLabel: 'Netflix Titles Cleaned & Analyzed',
    featured: false,
    repoUrl: 'https://github.com/pavani1319/Netflix-Data-Analysis',
    deliverableType: 'GitHub Repository',
    keyFeatures: [
      'Data cleaning pipeline handling null values in Director, Cast, and Country fields',
      'Time-series line plots mapping content addition trajectory from 2008 to present',
      'Categorical distribution charts comparing Movie vs TV Show ratios by country',
      'Genre co-occurrence heatmaps highlighting top content categories',
    ],
    challenges: [
      'Parsing multi-value string columns (e.g., listed_in genres and country lists) into clean flattened structures',
      'Converting non-standard date strings into datetime objects for chronological plotting',
    ],
    whatILearned: [
      'Advanced Pandas string manipulation methods (`.str.split()`, `.explode()`)',
      'Customizing Seaborn aesthetics to produce clean, publication-ready data graphics',
    ],
    architectureSnippet: `# Python EDA: Unnesting Genres and Plotting Growth
import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt

df = pd.read_csv('netflix_titles.csv')
df['date_added'] = pd.to_datetime(df['date_added'].str.strip())
df['year_added'] = df['date_added'].dt.year

# Plot Content Type Trend
sns.countplot(x='year_added', hue='type', data=df[df['year_added'] >= 2015], palette=['#824453', '#E8C5C8'])
plt.title('Netflix Content Additions by Year (2015-2021)')
plt.show()`,
    chartType: 'netflix',
  },
  {
    id: 'student-placement-analytics',
    title: 'Student Placement & Internship Analytics Dashboard',
    shortDescription: 'Real-world internship deliverable at Zyphotek tracking placement participation and support demand across departments.',
    category: 'BI & Dashboards',
    techStack: ['Excel', 'Power BI', 'Data Cleaning', 'DAX', 'Reporting'],
    problem: 'Institutional leadership lacked clear visibility into student placement readiness, internship participation, and department-specific skill gap support needs.',
    solution: 'Cleaned and transformed multi-source placement datasets in Excel, then developed an interactive Power BI dashboard featuring departmental breakdown KPIs, demand metrics, and actionable recommendations.',
    keyImpactMetric: '100%',
    keyImpactLabel: 'Departmental Coverage in Placement Strategy',
    featured: true,
    downloadReportUrl: '#download-internship-report',
    deliverableType: 'Internship Report & Presentation',
    keyFeatures: [
      'Built as a verified deliverable during the Zyphotek Technology Solutions Data Analytics Internship',
      'Cleaned raw student demographic, internship, and placement test data in Excel',
      'Designed Power BI dashboard visualizing department-wise placement percentages and demand gaps',
      'Formulated actionable recommendations for targeted resume & skill intervention workshops',
    ],
    challenges: [
      'Merging disparate Excel sheets with varying column conventions across academic departments',
      'Ensuring data privacy while displaying aggregate placement metrics to institutional stakeholders',
    ],
    whatILearned: [
      'Delivering real-world client-focused analytical artifacts under project deadline constraints',
      'Translating departmental placement data into high-level policy recommendations',
    ],
    architectureSnippet: `// Excel Data Prep Pipeline
1. Remove duplicates and standardize department acronyms (CSE, ECE, IT, MECH)
2. Impute missing internship duration fields using median values
3. Create Pivot Tables for initial participation distribution
4. Load clean data into Power BI Data Model
5. Build DAX Measure: [Placement Rate %] = DIVIDE(COUNTROWS(FILTER(Students, Status="Placed")), COUNTROWS(Students), 0)`,
    chartType: 'placement',
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'sap-business-data-cloud',
    title: 'Introducing SAP Business Data Cloud',
    issuer: 'SAP Learning',
    date: 'April 2026',
    verifyUrl: 'https://badger.learning.sap.com/verify/xubac-bugeg-pyves-nycyd-letas',
    credentialId: 'xubac-bugeg-pyves-nycyd-letas',
    hasCertificateViewer: true,
    certificateType: 'completion',
  },
  {
    id: 'tata-forage-simulation',
    title: 'Data Visualization: Empowering Business with Effective Insights',
    issuer: 'Tata x Forage Job Simulation',
    date: 'June 2026',
    hasCertificateViewer: true,
    certificateType: 'simulation',
    note: 'Completed real-world business simulation creating executive visuals and presenting data insights to C-suite leadership.',
  },
  {
    id: 'aws-genai-art-of-possible',
    title: 'Introduction to Generative AI – Art of the Possible',
    issuer: 'Amazon Web Services (AWS) Training & Certification',
    date: 'May 2026',
    hasCertificateViewer: true,
    certificateType: 'course',
  },
  {
    id: 'linkedin-data-analytics-career',
    title: 'Introduction to Career Skills in Data Analytics',
    issuer: 'LinkedIn Learning',
    date: 'December 2025',
    hasCertificateViewer: true,
    certificateType: 'course',
  },
  {
    id: 'google-cloud-skills-boost',
    title: 'Google Cloud Skills Boost — 15 Skill Badges',
    issuer: 'Google Cloud',
    date: '2024',
    hasCertificateViewer: true,
    certificateType: 'badge',
    note: 'Earned 15 Skill Badges including Looker, Dataplex, Cloud Storage, and Arcade Level 3 (2024).',
  },
  {
    id: 'nptel-gcp-foundations',
    title: 'Google Cloud Computing Foundations',
    issuer: 'NPTEL (IIT Kharagpur)',
    date: 'October 2024',
    hasCertificateViewer: true,
    certificateType: 'course',
    note: 'Completed formal academic certification course on cloud computing architectures and data pipelines.',
  },
  {
    id: 'zyphotek-internship-cert',
    title: 'Data Analytics Internship Completion Certificate',
    issuer: 'Zyphotek Technology Solutions (Thozhil Global)',
    date: 'June 2026',
    hasCertificateViewer: true,
    certificateType: 'completion',
    note: 'Verified online internship (27 May 2026 – 26 June 2026) signed by Founder Vignesh K.',
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'anveshana2k26-finalist',
    title: 'Finalist — Anveshana2K26 Hackathon',
    event: 'Anveshana2K26 24-Hour National Hackathon',
    organizer: 'Sasi Institute of Technology & Engineering',
    date: '2026',
    description: 'Advanced to the Final Round of this competitive 24-hour hackathon, selected from numerous submissions for innovative STEM problem-solving, rapid prototyping, and data presentation under high-pressure conditions.',
    tags: ['24-Hour Hackathon', 'Finalist', 'STEM Problem Solving', 'Rapid Prototyping'],
    highlights: [
      'Selected among top teams from hundreds of regional submissions',
      'Engineered working solution within tight 24-hour hackathon window',
      'Presented data-driven pitch and technical prototype to expert judging panel',
    ],
  },
];

export const EDUCATION: Education[] = [
  {
    id: 'be-cse',
    degree: 'Bachelor of Engineering — Computer Science and Engineering',
    institution: 'Prathyusha Engineering College (Autonomous)',
    location: 'Chennai, Tamil Nadu, India',
    period: 'Sept 2023 – May 2027',
    grade: '8.1',
    gradeLabel: 'CGPA',
    status: 'Final-Year Undergraduate',
    highlights: [
      'Specializing in Data Analytics, Database Systems, SQL, and Machine Learning',
      'Active participant in technical symposiums, hackathons, and workshops',
      'Hands-on coursework in DBMS, Object-Oriented Programming, and Data Mining',
    ],
  },
  {
    id: 'intermediate',
    degree: 'Board of Intermediate Education (12th / Pre-University)',
    institution: 'Sri Vema Junior College',
    location: 'Andhra Pradesh, India',
    period: '2021 – 2023',
    grade: '92.4%',
    gradeLabel: 'Marks Percentage',
    status: 'Completed with Distinction',
    highlights: [
      'Strong mathematical foundation in calculus, statistics, and linear algebra',
      'Consistently ranked top of cohort in analytical and quantitative subjects',
    ],
  },
];

export const GITHUB_STATS: GitHubStats = {
  publicRepos: 4,
  totalStars: 12,
  contributionsThisYear: 184,
  topLanguages: [
    { name: 'Python', percentage: 48, color: '#3572A5' },
    { name: 'Power BI / DAX', percentage: 28, color: '#F2C811' },
    { name: 'SQL', percentage: 18, color: '#e38c00' },
    { name: 'HTML/CSS/Excel', percentage: 6, color: '#563d7c' },
  ],
  leetcode: {
    username: '0OAMOGGCPl',
    solvedTotal: 128,
    easySolved: 74,
    mediumSolved: 48,
    hardSolved: 6,
    ranking: 'Top 18%',
  },
};
