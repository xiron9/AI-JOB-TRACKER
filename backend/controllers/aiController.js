const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize Gemini API (safely)
let genAI = null;
if (process.env.GEMINI_API_KEY) {
  try {
    genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  } catch (error) {
    console.error('Failed to initialize GoogleGenerativeAI:', error);
  }
}

// -------------------------------------------------------------
// SIMULATOR FALLBACKS (Smart rule-based simulation)
// -------------------------------------------------------------

const simulateJDAnalysis = (jdText) => {
  const text = jdText.toLowerCase();
  
  // Base keywords database
  const keywordsList = [
    'react', 'node.js', 'mongodb', 'express', 'javascript', 'typescript', 
    'python', 'docker', 'aws', 'kubernetes', 'sql', 'redux', 'git', 
    'graphql', 'next.js', 'ci/cd', 'testing', 'agile', 'css', 'html'
  ];
  
  // Find present keywords
  const presentKeywords = keywordsList.filter(kw => text.includes(kw));
  
  // Default keywords if text is short
  const keywords = presentKeywords.length > 0 
    ? presentKeywords.map(k => k.charAt(0).toUpperCase() + k.slice(1))
    : ['React', 'Node.js', 'JavaScript', 'REST APIs', 'Git'];
    
  // Separate strong and missing skills
  let strongSkills = [];
  let missingSkills = [];
  
  if (keywords.includes('React') || keywords.includes('Javascript')) {
    strongSkills.push('React', 'JavaScript', 'HTML/CSS');
  } else {
    strongSkills.push('Python', 'Git', 'SQL');
  }
  
  if (text.includes('docker') || text.includes('container')) {
    strongSkills.push('Docker');
  } else {
    missingSkills.push('Docker');
  }

  if (text.includes('aws') || text.includes('cloud')) {
    strongSkills.push('AWS Cloud');
  } else {
    missingSkills.push('AWS Cloud (S3, EC2)');
  }
  
  if (!keywords.includes('Typescript') && !text.includes('typescript')) {
    missingSkills.push('TypeScript');
  } else {
    strongSkills.push('TypeScript');
  }

  if (missingSkills.length === 0) {
    missingSkills = ['Kubernetes', 'CI/CD Pipelines'];
  }

  // Calculate Match Score
  let matchScore = 75;
  if (strongSkills.length > 2) matchScore += 10;
  if (missingSkills.length > 2) matchScore -= 8;
  matchScore = Math.max(50, Math.min(96, matchScore)); // clamp between 50 and 96

  // Formulate learning areas and tips
  const recommendedLearning = missingSkills.map(skill => `Complete a crash course or build a small project using ${skill} to address this gap.`);
  recommendedLearning.push('Practice mock coding interviews focusing on Data Structures & Algorithms.');

  const tailoringTips = [
    `Highlight experience with ${strongSkills.join(', ')} prominently at the top of your resume.`,
    `Add a bullet point about building a deployment workflow or containerized app to showcase familiarity with operational tools.`,
    `Ensure your projects section clearly details your contribution to backend architecture or front-end components.`,
  ];

  return {
    matchScore,
    keywords,
    strongSkills,
    missingSkills,
    recommendedLearning,
    tailoringTips
  };
};

const simulateInterviewQuestions = (role, difficulty) => {
  const r = role.toLowerCase();
  let questions = [];

  const techLevel = difficulty === 'Hard' ? 'advanced' : difficulty === 'Medium' ? 'intermediate' : 'basic';

  if (r.includes('front') || r.includes('react') || r.includes('ui') || r.includes('ux')) {
    questions = [
      {
        id: 1,
        type: 'Technical',
        question: `Explain the Virtual DOM and how React's reconciliation algorithm works. (${techLevel})`,
        answer: 'React creates a lightweight in-memory representation of the real DOM called the Virtual DOM. When state changes, a new Virtual DOM tree is created. React compares (diffs) this new tree with the previous one. Once the differences are identified, React computes the most efficient update path and updates only those specific nodes in the real DOM. This batching and selective updating minimizes expensive browser reflows and repaints, boosting frontend performance.',
        tips: 'Mention keys in list rendering, state batching, and fiber architecture if interviewing for senior or intermediate roles.'
      },
      {
        id: 2,
        type: 'Technical',
        question: 'What are the main differences between Server-Side Rendering (SSR) and Client-Side Rendering (CSR)?',
        answer: 'In CSR, the server sends a minimal HTML shell and a large JavaScript bundle. The browser downloads the JS, builds the DOM, and renders the page. In SSR, the server pre-renders the HTML page with data and sends a fully formed page to the browser. The browser displays it immediately, and then "hydrates" it by attaching JS event listeners.',
        tips: 'Contrast SEO friendliness (SSR is better) and load performance metrics like FCP (First Contentful Paint).'
      },
      {
        id: 3,
        type: 'Behavioral',
        question: 'Describe a time you faced a challenging front-end bug and how you resolved it.',
        answer: 'Give a structured answer using the STAR method: Situation (bug/race condition), Task (identify cause), Action (utilized dev tools, profiler, and step-by-step debugger to trace lifecycle updates), Result (fixed state leak, improving render speed by 30%).',
        tips: 'Showcase your systematic debugging process and familiarity with Chrome Developer Tools.'
      },
      {
        id: 4,
        type: 'HR',
        question: 'Why do you want to join our team as a Frontend Developer?',
        answer: 'Express excitement about the company’s product aesthetics and modern technology choices. Explain how your passion for crafting accessible, high-performance user interfaces fits their product goals.',
        tips: 'Research the company\'s web layout beforehand and reference specific design details they get right.'
      }
    ];
  } else if (r.includes('back') || r.includes('node') || r.includes('express') || r.includes('api')) {
    questions = [
      {
        id: 1,
        type: 'Technical',
        question: `How does Node.js handle concurrency despite being single-threaded? (${techLevel})`,
        answer: 'Node.js uses an Event Loop and a Thread Pool (via the libuv library) to execute non-blocking asynchronous I/O operations. When an asynchronous operation (like a database query or network request) starts, Node offloads it to the system kernel or the thread pool. The single main thread continues executing other code. Once the async task completes, its callback is queued in the callback queue and executed by the event loop when the call stack is empty.',
        tips: 'Discuss blocking vs. non-blocking operations, the role of libuv, and avoid confusing single-threading with single-process.'
      },
      {
        id: 2,
        type: 'Technical',
        question: 'Explain the difference between SQL and NoSQL databases, and when to use MongoDB over PostgreSQL.',
        answer: 'SQL databases (PostgreSQL) are relational, table-based, schemas-enforced, and scale vertically. NoSQL databases (MongoDB) are document-based, schema-less, and scale horizontally. Use MongoDB when working with rapidly evolving unstructured data, real-time analytics, or high-write requirements. Use PostgreSQL when strict ACID compliance, relational mappings, and complex queries are critical.',
        tips: 'Contrast schema flexibility vs. transaction reliability (ACID).'
      },
      {
        id: 3,
        type: 'Behavioral',
        question: 'Describe a scenario where a database query was performing slowly and how you optimized it.',
        answer: 'Use STAR: Situation (high response latency), Task (reduce load), Action (analyzed query execution plan using explain(), created indexes on heavily searched fields, denormalized records, or cached lookups in Redis), Result (cut latency by 80%).',
        tips: 'Highlight database indexing, query optimization practices, and monitoring tools.'
      },
      {
        id: 4,
        type: 'HR',
        question: 'Where do you see yourself in five years as a Software Engineer?',
        answer: 'Focus on your desire to master system design, take ownership of critical services, mentor junior developers, and contribute to scale challenges.',
        tips: 'Align your personal career progression with the growth of the engineering team.'
      }
    ];
  } else {
    // Default Generic Software Engineer questions
    questions = [
      {
        id: 1,
        type: 'Technical',
        question: `What is JWT (JSON Web Token) authentication and how does it secure APIs? (${techLevel})`,
        answer: 'JWT is a stateless token format containing three parts: Header, Payload, and Signature. During login, the server generates a token signed using a secret key and sends it to the client. The client stores it (e.g., in localStorage or cookies) and sends it in the Authorization header for subsequent API calls. The server verifies the signature using its secret. Since the payload holds user identity, the server doesn’t need to query a session database, making it highly scalable.',
        tips: 'Discuss token security: mention XSS, CSRF risks, using HttpOnly cookies, and token expiration.'
      },
      {
        id: 2,
        type: 'Technical',
        question: 'What are REST APIs and what are some best practices for designing them?',
        answer: 'REST (Representational State Transfer) is an architectural style for design. Best practices include: using nouns for resource endpoints (e.g. /api/jobs instead of /api/getJobs), utilizing HTTP methods correctly (GET, POST, PUT, DELETE), returning descriptive HTTP status codes (200, 201, 400, 401, 404, 500), supporting filtering/pagination, and versioning endpoints.',
        tips: 'Emphasize statelessness and returning structured JSON payloads.'
      },
      {
        id: 3,
        type: 'Behavioral',
        question: 'Tell me about a time you had to work on a team project under a tight deadline.',
        answer: 'Use STAR: Situation (hackathon or university group project deadline), Task (build core feature), Action (divided tasks, set up clean Git workflow, focused on MVP first, communicated blockers early), Result (submitted successfully on time).',
        tips: 'Focus on communication, adaptability, and task prioritization.'
      },
      {
        id: 4,
        type: 'HR',
        question: 'How do you keep up-to-date with new technologies and programming practices?',
        answer: 'Talk about reading tech newsletters, engineering blogs (like Vercel, Stripe, or Netflix), working on personal side projects, and participating in coding communities.',
        tips: 'Mention specific platforms or blogs you follow to show genuine curiosity.'
      }
    ];
  }

  // Add a helper follow-up question
  questions.push({
    id: 5,
    type: 'Follow-Up',
    question: `How would you scale this system if it experienced a 10x spike in concurrent users?`,
    answer: 'Implement load balancing, distribute database reads via replicas, add redis caching layer for slow endpoints, optimize asset loading via CDNs, and auto-scale containers.',
    tips: 'Mention horizontal scaling and bottleneck analysis.'
  });

  return questions;
};

// -------------------------------------------------------------
// CONTROLLER HANDLERS
// -------------------------------------------------------------

// @desc    Analyze job description
// @route   POST /api/ai/analyze-jd
// @access  Private
const analyzeJD = async (req, res) => {
  const { jdText } = req.body;

  if (!jdText || jdText.trim() === '') {
    return res.status(400).json({ success: false, message: 'Please provide job description text' });
  }

  // If no Gemini API key, use simulator
  if (!genAI) {
    console.log('Gemini API key not found. Using simulated analyzer fallback.');
    const analysis = simulateJDAnalysis(jdText);
    return res.status(200).json({ success: true, source: 'simulation', data: analysis });
  }

  try {
    // Live Gemini implementation
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    const prompt = `
      You are an expert technical recruiter. Analyze the following job description and provide a JSON response summarizing it for a candidate.
      
      Respond strictly in valid JSON format. Do not write markdown tags (like \`\`\`json) or conversational text. Return ONLY the JSON object.
      
      JSON Structure:
      {
        "matchScore": <integer between 50 and 98 based on standard resume fits>,
        "keywords": [<array of 6-8 core technical terms found in the text>],
        "strongSkills": [<array of 3-4 web development/programming skills implied as strong candidate criteria>],
        "missingSkills": [<array of 2-3 technical/operational skills that the candidate might lack or need to add>],
        "recommendedLearning": [<array of 2-3 specific topics they should study or revise based on the missing skills>],
        "tailoringTips": [<array of 3 specific resume editing tips to make their profile match this job description>]
      }

      Job Description:
      "${jdText}"
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const rawText = response.text().trim();
    
    // Clean potential markdown container quotes if Gemini returns them
    let cleanedText = rawText;
    if (cleanedText.startsWith('```json')) {
      cleanedText = cleanedText.substring(7);
    }
    if (cleanedText.startsWith('```')) {
      cleanedText = cleanedText.substring(3);
    }
    if (cleanedText.endsWith('```')) {
      cleanedText = cleanedText.substring(0, cleanedText.length - 3);
    }
    cleanedText = cleanedText.trim();

    try {
      const parsedData = JSON.parse(cleanedText);
      res.status(200).json({ success: true, source: 'gemini-api', data: parsedData });
    } catch (parseError) {
      console.error('Failed to parse Gemini response as JSON. Raw output:', rawText);
      // Fallback to simulator if parsing fails
      const analysis = simulateJDAnalysis(jdText);
      res.status(200).json({ success: true, source: 'simulation-parse-fallback', data: analysis });
    }
  } catch (error) {
    console.error('Gemini API request failed:', error);
    const analysis = simulateJDAnalysis(jdText);
    res.status(200).json({ success: true, source: 'simulation-error-fallback', data: analysis });
  }
};

// @desc    Generate interview questions
// @route   POST /api/ai/interview-questions
// @access  Private
const generateInterviewQuestions = async (req, res) => {
  const { role, difficulty } = req.body;

  if (!role) {
    return res.status(400).json({ success: false, message: 'Please provide a job role' });
  }

  const activeDifficulty = difficulty || 'Medium';

  if (!genAI) {
    console.log('Gemini API key not found. Using simulated interview generator fallback.');
    const questions = simulateInterviewQuestions(role, activeDifficulty);
    return res.status(200).json({ success: true, source: 'simulation', data: questions });
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    const prompt = `
      You are an expert interviewer. Generate a set of 5 interview questions for a candidate interviewing for the role of: "${role}".
      Difficulty level: ${activeDifficulty}.
      
      Generate a mixture of Technical, Behavioral, HR, and Follow-Up questions.
      
      Respond strictly in valid JSON format. Do not write markdown tags (like \`\`\`json) or conversational text. Return ONLY the JSON array.
      
      JSON Structure (Array of objects):
      [
        {
          "id": 1,
          "type": "Technical" | "Behavioral" | "HR" | "Follow-Up",
          "question": "<The question string>",
          "answer": "<A detailed suggested model answer to guide the candidate>",
          "tips": "<Interview tips or evaluation indicators for this specific question>"
        },
        ...
      ]
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const rawText = response.text().trim();
    
    let cleanedText = rawText;
    if (cleanedText.startsWith('```json')) {
      cleanedText = cleanedText.substring(7);
    }
    if (cleanedText.startsWith('```')) {
      cleanedText = cleanedText.substring(3);
    }
    if (cleanedText.endsWith('```')) {
      cleanedText = cleanedText.substring(0, cleanedText.length - 3);
    }
    cleanedText = cleanedText.trim();

    try {
      const parsedData = JSON.parse(cleanedText);
      res.status(200).json({ success: true, source: 'gemini-api', data: parsedData });
    } catch (parseError) {
      console.error('Failed to parse Gemini interview questions as JSON. Raw:', rawText);
      const questions = simulateInterviewQuestions(role, activeDifficulty);
      res.status(200).json({ success: true, source: 'simulation-parse-fallback', data: questions });
    }
  } catch (error) {
    console.error('Gemini API interview generation request failed:', error);
    const questions = simulateInterviewQuestions(role, activeDifficulty);
    res.status(200).json({ success: true, source: 'simulation-error-fallback', data: questions });
  }
};

module.exports = {
  analyzeJD,
  generateInterviewQuestions
};
