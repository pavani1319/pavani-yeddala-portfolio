import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { PERSONAL_INFO, PROJECTS, WORK_EXPERIENCES, SKILL_CATEGORIES, CERTIFICATIONS, ACHIEVEMENTS, EDUCATION } from './src/data/portfolioData.js';
import { RECRUITER_FAQS } from './src/data/recruiterFaqs.js';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // Live GitHub Stats Proxy API
  app.get('/api/github-stats', async (req, res) => {
    try {
      const userRes = await fetch('https://api.github.com/users/pavani1319', {
        headers: { 'User-Agent': 'PavaniPortfolio/1.0' },
      });

      if (!userRes.ok) {
        throw new Error(`GitHub API returned status ${userRes.status}`);
      }

      const userData = await userRes.json();

      const reposRes = await fetch('https://api.github.com/users/pavani1319/repos?per_page=100&sort=updated', {
        headers: { 'User-Agent': 'PavaniPortfolio/1.0' },
      });
      const reposData = reposRes.ok ? await reposRes.json() : [];

      let totalStars = 0;
      if (Array.isArray(reposData)) {
        totalStars = reposData.reduce((acc: number, repo: any) => acc + (repo.stargazers_count || 0), 0);
      }

      res.json({
        success: true,
        publicRepos: userData.public_repos || 4,
        followers: userData.followers || 0,
        totalStars,
        avatarUrl: userData.avatar_url,
        bio: userData.bio,
        location: userData.location,
      });
    } catch (err: any) {
      console.warn('GitHub API fetch fallback:', err.message);
      res.json({
        success: false,
        fallback: true,
        publicRepos: 4,
        followers: 2,
        totalStars: 12,
        avatarUrl: 'https://avatars.githubusercontent.com/u/192874015?v=4',
      });
    }
  });

  // AI Recruiter Assistant Chat Endpoint
  app.post('/api/chat', async (req, res) => {
    const { message } = req.body;

    if (!message || typeof message !== 'string') {
      res.status(400).json({ error: 'Message is required' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;

    // Build facts context
    const factsContext = `
You are Pavani Yeddala's personal AI Recruiter Assistant. Answer questions accurately, concisely, professionally, and enthusiastically using ONLY the verified facts below. Never invent metrics, companies, or experience not listed here.

Candidate Profile:
- Name: ${PERSONAL_INFO.name}
- Role Target: ${PERSONAL_INFO.title} (Open to Data Analyst, BI Analyst, Data Analytics, Junior Data Science)
- Tagline: "${PERSONAL_INFO.tagline}" - ${PERSONAL_INFO.narrativeQuote}
- Location: ${PERSONAL_INFO.location}
- Email: ${PERSONAL_INFO.email}
- LinkedIn: ${PERSONAL_INFO.linkedin}
- GitHub: ${PERSONAL_INFO.github}
- LeetCode: ${PERSONAL_INFO.leetcode}
- Education:
  * B.E. Computer Science and Engineering at Prathyusha Engineering College, Chennai (Sept 2023 - May 2027), CGPA 8.1 (Final-year student)
  * Board of Intermediate Education, Sri Vema Junior College, AP (2021-2023), 92.4%

Technical Stack & Skills:
- Programming: Python (Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn)
- Databases & Querying: SQL (Joins, Subqueries, Aggregations, CTEs, Window Functions)
- BI & Visualization: Power BI (DAX, Data Modeling, Measures), Excel (Pivot Tables, Lookups, Reporting)
- Core Concepts: Exploratory Data Analysis (EDA), Data Cleaning & Preprocessing, Statistical Analysis, Machine Learning Classification

Work Experience:
- Data Analytics Intern at Zyphotek Technology Solutions (via Thozhil Global Internship Platform), May 2026 - June 2026 (1 month, remote).
  * Extracted, cleaned, and analyzed student placement & internship data in Excel & SQL.
  * Built an interactive Power BI dashboard tracking placement trends and support demand by department.
  * Delivered data-backed recommendations for student career support strategies.
  * Verified internship completion certificate signed by Founder Vignesh K.

Projects (5 Case Studies):
1. Customer Churn Prediction (Python, SQL, Scikit-learn) - Analyzed 7,043 telecom records; 81.55% accuracy with Logistic Regression; identified pricing & tenure as top churn drivers.
2. Sales Data Analysis Dashboard (Power BI, SQL, Excel, Python) - Real-time executive KPI revenue tracking with dynamic DAX measures.
3. Tata Retail Sales Analysis (Power BI) - Retail sales analysis for revenue growth channels, coupled with Tata x Forage Data Visualization Job Simulation.
4. Netflix Content Data Analysis (Python, Pandas, Matplotlib) - EDA on 8,800+ titles evaluating content growth and genre patterns.
5. Student Placement & Internship Analytics Dashboard (Excel, Power BI) - Real-world internship deliverable at Zyphotek tracking departmental placement support demand.

Certifications & Achievements:
- SAP Business Data Cloud (SAP Learning)
- Data Visualization Job Simulation (Tata x Forage)
- Intro to Generative AI (AWS)
- Intro to Career Skills in Data Analytics (LinkedIn Learning)
- Google Cloud Computing Foundations (NPTEL IIT Kharagpur)
- Google Cloud Skills Boost (15 Skill Badges)
- Finalist, Anveshana2K26 24-Hour National Hackathon (Sasi Institute of Tech & Engineering)
`;

    if (apiKey) {
      try {
        const ai = new GoogleGenAI({ apiKey });
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: [
            {
              role: 'user',
              parts: [
                { text: factsContext },
                { text: `Recruiter/Visitor asked: "${message}". Respond in 2-3 concise, friendly, recruiter-focused sentences.` }
              ]
            }
          ]
        });

        const replyText = response.text || 'Pavani is a skilled Data Analyst specializing in SQL, Python, and Power BI. Feel free to contact her at pavaniyeddala13@gmail.com!';
        res.json({ reply: replyText, source: 'ai' });
        return;
      } catch (err: any) {
        console.warn('Gemini API call failed, falling back to local recruiter FAQ:', err.message);
      }
    }

    // Fallback search logic if API key is not present or failed
    const lower = message.toLowerCase();
    const matchedFaq = RECRUITER_FAQS.find((faq) =>
      faq.keywords.some((kw) => lower.includes(kw))
    );

    if (matchedFaq) {
      res.json({ reply: matchedFaq.answer, source: 'faq' });
    } else {
      res.json({
        reply: `Pavani Yeddala is a detail-oriented Data Analyst from Chennai specializing in SQL, Python, Power BI, and turning data into actionable business decisions. She recently completed a Data Analytics internship at Zyphotek Technology Solutions and achieved 81.55% accuracy on her Customer Churn ML model. Contact her directly at ${PERSONAL_INFO.email} or via LinkedIn!`,
        source: 'default',
      });
    }
  });

  // Vite development middleware vs production static serve
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server failed to start:', err);
});
