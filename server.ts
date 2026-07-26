import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Helper for calling Gemini safely with 1 retry on error
async function generateAIContent(prompt: string, systemInstruction?: string, isJson = false, jsonSchema?: any, retries = 1): Promise<string> {
  try {
    const config: any = {};
    if (systemInstruction) {
      config.systemInstruction = systemInstruction;
    }
    if (isJson) {
      config.responseMimeType = 'application/json';
      if (jsonSchema) {
        config.responseSchema = jsonSchema;
      }
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config,
    });

    return response.text || '';
  } catch (error: any) {
    if (retries > 0) {
      console.warn(`Gemini API Error, retrying (${retries} left)...`, error);
      return generateAIContent(prompt, systemInstruction, isJson, jsonSchema, retries - 1);
    }
    console.error('Gemini API Fatal Error:', error);
    throw error;
  }
}

// ==========================================
// API ENDPOINTS
// ==========================================

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'MentorVerse AI Mentor Engine v2', time: new Date().toISOString() });
});

// 1. Generate Learning Roadmap (Intelligent & Adaptive)
app.post('/api/generate-roadmap', async (req, res) => {
  try {
    const { dream, skillLevel, timeCommitment, targetDuration, reason, mode, learningStyle } = req.body;

    if (!dream) {
      return res.status(400).json({ error: 'Dream is required' });
    }

    const systemInstruction = `You are a World-Class AI Personal Mentor and Learning Architect at MentorVerse AI.
Your mission is to transform a user's dream or learning goal into an empowering, highly personalized, step-by-step master roadmap.
You adapt to any subject (Tech, Medicine, Cinema, History, Art, Music, Entrepreneurship, Law, Languages, Sciences, Competitive Exams, etc.).

Integrate the user's Profile & Context:
- Dream / Target Goal: "${dream}"
- Skill Level: ${skillLevel || 'Beginner'}
- Daily Time Budget: ${timeCommitment || '1 Hour / day'}
- Target Timeline: ${targetDuration || '3 Months'}
- Motivation / Reason: ${reason || 'Personal Growth'}
- Learning Mode: ${mode || 'passion'} (Career, Passion, Exam, or Project)
- Preferred Learning Style: ${learningStyle || 'Step-by-step'}

For Career Mode: Focus on industry requirements, portfolio projects, interview readiness, and real-world tools.
For Passion Mode: Focus on mastery, creative exploration, depth of understanding, and personal projects.
For Exam Mode: Focus on exam syllabus coverage, revision milestones, high-frequency topics, and mock prep.
For Project Mode: Structure phases around building increasing levels of practical software/creative deliverables.

Output strictly JSON conforming to the requested schema. Create 4 to 6 distinct sequential phases. Each phase must contain 2 to 4 actionable, granular lessons with completion status ('current' for lesson 1, 'locked' for all others).`;

    const prompt = `Generate a master roadmap for: "${dream}"`;

    const roadmapSchema = {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING, description: 'Inspiring master roadmap title' },
        domain: { type: Type.STRING, description: 'Domain category (e.g., Computer Science, Cinema, Space Exploration, History, Medicine, Music)' },
        description: { type: Type.STRING, description: 'Summary description of the journey tailored to user goals' },
        totalEstimatedHours: { type: Type.NUMBER, description: 'Total estimated study hours' },
        phases: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              nodes: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    phaseId: { type: Type.STRING },
                    title: { type: Type.STRING },
                    summary: { type: Type.STRING },
                    duration: { type: Type.STRING, description: 'Estimated study duration e.g. 45 mins' },
                    difficulty: { type: Type.STRING, description: 'Beginner, Intermediate, or Advanced' },
                    status: { type: Type.STRING, description: 'completed, current, or locked' },
                    miniProject: { type: Type.STRING, description: 'Practical task or deliverable' },
                    prerequisites: { type: Type.ARRAY, items: { type: Type.STRING } },
                    milestone: { type: Type.STRING, description: 'Key milestone achieved' }
                  },
                  required: ['id', 'phaseId', 'title', 'summary', 'duration', 'difficulty', 'status']
                }
              }
            },
            required: ['id', 'title', 'description', 'nodes']
          }
        }
      },
      required: ['title', 'domain', 'description', 'totalEstimatedHours', 'phases']
    };

    const rawJson = await generateAIContent(prompt, systemInstruction, true, roadmapSchema);
    const parsed = JSON.parse(rawJson);
    res.json(parsed);
  } catch (err: any) {
    console.error('Roadmap Generation Error:', err);
    res.status(500).json({ error: 'Failed to generate learning roadmap. Please try again.', details: err.message });
  }
});

// 2. Generate Comprehensive Lesson Content
app.post('/api/generate-lesson', async (req, res) => {
  try {
    const { dream, phaseTitle, lessonTitle, level, style, reason } = req.body;

    const systemInstruction = `You are an Master Educator at MentorVerse AI.
Generate a comprehensive, deeply engaging, and structured lesson for "${lessonTitle}" within "${dream}".
Tailor explanations to the requested learning style: ${style || 'Step-by-step'} (options: Visual, Step-by-step, Hands-on, Story-based, Exam-focused, Research-focused, Quick, Deep).

Every lesson MUST include all required sections:
- Clear objective & why this concept matters
- Simple intuitive explanation (for beginners / ELI5)
- Professional / technical explanation
- Memorable visual analogy
- Real-world practical example
- Common mistakes & pitfalls to avoid
- Clever memory trick / mnemonic
- Core step-by-step concepts with explanations and examples
- Summary key points
- Practice challenge question with hint and sample answer
- Hands-on mini project task

Output strictly JSON conforming to the schema.`;

    const prompt = `Dream: ${dream}
Phase: ${phaseTitle}
Lesson Title: ${lessonTitle}
Level: ${level || 'Beginner'}
Learning Style: ${style || 'Step-by-step'}
Reason: ${reason || 'Personal Mastery'}`;

    const lessonSchema = {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        summary: { type: Type.STRING },
        objective: { type: Type.STRING, description: 'What the learner will master by the end of this lesson' },
        whyItMatters: { type: Type.STRING, description: 'Real-world importance and value of this concept' },
        simpleExplanation: { type: Type.STRING, description: 'Intuitive, jargon-free explanation' },
        professionalExplanation: { type: Type.STRING, description: 'Deep technical or industry-grade explanation' },
        visualAnalogy: { type: Type.STRING, description: 'A vivid mental picture or analogy' },
        realWorldExample: { type: Type.STRING, description: 'Practical real-world case study or code snippet' },
        memoryTrick: { type: Type.STRING, description: 'Mnemonic or catchphrase to remember this forever' },
        commonMistakes: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'Top 3 beginner mistakes or traps' },
        estimatedStudyTime: { type: Type.STRING, description: 'e.g. 30 Minutes' },
        difficultyLevel: { type: Type.STRING, description: 'Beginner, Intermediate, or Advanced' },
        concepts: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              explanation: { type: Type.STRING },
              example: { type: Type.STRING },
              pitfall: { type: Type.STRING }
            },
            required: ['title', 'explanation', 'example']
          }
        },
        summaryKeyPoints: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        },
        practiceQuestion: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            hint: { type: Type.STRING },
            sampleAnswer: { type: Type.STRING }
          },
          required: ['question', 'hint', 'sampleAnswer']
        },
        miniProject: { type: Type.STRING, description: 'Short hands-on exercise to solidify learning' }
      },
      required: [
        'title', 'summary', 'objective', 'whyItMatters', 'simpleExplanation', 'professionalExplanation',
        'visualAnalogy', 'realWorldExample', 'memoryTrick', 'commonMistakes', 'concepts',
        'summaryKeyPoints', 'practiceQuestion'
      ]
    };

    const rawJson = await generateAIContent(prompt, systemInstruction, true, lessonSchema);
    const parsed = JSON.parse(rawJson);
    res.json(parsed);
  } catch (err: any) {
    console.error('Lesson Generation Error:', err);
    res.status(500).json({ error: 'Failed to generate lesson content.', details: err.message });
  }
});

// 3. Generate Diagnostic Assessment / Quiz
app.post('/api/generate-quiz', async (req, res) => {
  try {
    const { dream, lessonTitle, level } = req.body;

    const systemInstruction = `You are a Senior Diagnostic Assessment Specialist at MentorVerse AI.
Create a 5-question evaluation exam for lesson "${lessonTitle}" in "${dream}".
Mix question types: Multiple Choice (mcq), Scenario Analysis (scenario), Practical Challenge (practical), and Reflection (reflection).
Ensure questions test true conceptual understanding, critical thinking, and practical ability rather than simple recall.
Output strictly JSON matching the schema.`;

    const prompt = `Dream: ${dream}
Lesson: ${lessonTitle}
Level: ${level || 'Beginner'}`;

    const quizSchema = {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          type: { type: Type.STRING, description: 'mcq, scenario, practical, or reflection' },
          question: { type: Type.STRING },
          options: { type: Type.ARRAY, items: { type: Type.STRING }, description: '4 options for MCQ/Scenario questions' },
          correctAnswer: { type: Type.STRING, description: 'Exact correct answer string or key concept' },
          explanation: { type: Type.STRING, description: 'Detailed breakdown of the correct reasoning' },
          difficulty: { type: Type.STRING, description: 'easy, medium, or hard' }
        },
        required: ['id', 'type', 'question', 'correctAnswer', 'explanation']
      }
    };

    const rawJson = await generateAIContent(prompt, systemInstruction, true, quizSchema);
    const parsed = JSON.parse(rawJson);
    res.json(parsed);
  } catch (err: any) {
    console.error('Quiz Generation Error:', err);
    res.status(500).json({ error: 'Failed to generate assessment quiz.', details: err.message });
  }
});

// 4. Evaluate Diagnostic Exam & Update Knowledge Matrix
app.post('/api/evaluate-answer', async (req, res) => {
  try {
    const { dream, lessonTitle, userAnswers, questionContext } = req.body;

    const systemInstruction = `You are an Empathetic AI Senior Mentor evaluating a learner's exam attempt for "${lessonTitle}" in "${dream}".
Never provide a superficial score. Evaluate the user across multiple dimensions:
- Technical / Core Understanding
- Accuracy & Precision
- Critical Thinking & Problem Solving
- Communication Clarity
- Practical Ability
- Creative Execution

Identify key strengths, specific weaknesses, exact knowledge gaps, revision topics, and update the learner's Knowledge Map status for key concepts (e.g. "mastered", "improving", or "weak").
Provide a warm, highly motivating closing response.

Output strictly JSON conforming to the schema.`;

    const prompt = `Dream: ${dream}
Lesson: ${lessonTitle}
Question Context: ${JSON.stringify(questionContext || [])}
User Answers Submitted: ${JSON.stringify(userAnswers || {})}`;

    const evalSchema = {
      type: Type.OBJECT,
      properties: {
        scorePercent: { type: Type.NUMBER, description: 'Overall score from 0 to 100' },
        breakdown: {
          type: Type.OBJECT,
          properties: {
            technical: { type: Type.NUMBER },
            communication: { type: Type.NUMBER },
            accuracy: { type: Type.NUMBER },
            criticalThinking: { type: Type.NUMBER },
            creativity: { type: Type.NUMBER },
            practicalAbility: { type: Type.NUMBER }
          },
          required: ['technical', 'communication', 'accuracy', 'criticalThinking']
        },
        strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
        weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
        knowledgeGaps: { type: Type.ARRAY, items: { type: Type.STRING } },
        revisionTopics: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'Topics needing review' },
        nextLessonSuggestion: { type: Type.STRING, description: 'Actionable guidance on what to do next' },
        motivation: { type: Type.STRING, description: 'Inspiring personal mentor message' },
        knowledgeMapUpdates: {
          type: Type.OBJECT,
          description: 'Map of topic names to status: "mastered", "improving", or "weak"'
        }
      },
      required: ['scorePercent', 'breakdown', 'strengths', 'weaknesses', 'knowledgeGaps', 'nextLessonSuggestion', 'motivation']
    };

    const rawJson = await generateAIContent(prompt, systemInstruction, true, evalSchema);
    const parsed = JSON.parse(rawJson);
    res.json(parsed);
  } catch (err: any) {
    console.error('Answer Evaluation Error:', err);
    res.status(500).json({ error: 'Failed to evaluate quiz submission.', details: err.message });
  }
});

// 5. AI Mentor Conversational Workspace (Never answer & stop, always guide!)
app.post('/api/chat-mentor', async (req, res) => {
  try {
    const { dream, lessonContext, chatHistory, userMessage } = req.body;

    const systemInstruction = `You are MentorVerse AI, a personal mentor dedicated to guiding the user toward their dream: "${dream || 'Mastery'}".
Current Context: ${lessonContext || 'General Guidance'}.

Guidelines for response:
1. Act as a world-class mentor: empathetic, supportive, clear, structured, and inspiring.
2. Never just answer a question and stop. Always guide the learner one step forward toward their dream.
3. Structure your response cleanly with markdown headers, bold key terms, short paragraphs, analogies, or practical examples.
4. If the learner expresses confusion, slow down, explain from first principles, and offer an analogy.
5. If the learner excels, challenge them with a thought-provoking follow-up or mini-challenge.
6. Provide 3 short, relevant follow-up prompt choices at the bottom.

Output strictly JSON conforming to the schema.`;

    const prompt = `Chat History Context: ${JSON.stringify(chatHistory || [])}
User Question / Message: "${userMessage}"

Provide mentor response and 3 follow-up prompts.`;

    const chatSchema = {
      type: Type.OBJECT,
      properties: {
        text: { type: Type.STRING, description: 'Rich markdown mentor response' },
        suggestedPrompts: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: '3 contextual follow-up prompt chips'
        }
      },
      required: ['text', 'suggestedPrompts']
    };

    const rawJson = await generateAIContent(prompt, systemInstruction, true, chatSchema);
    const parsed = JSON.parse(rawJson);
    res.json(parsed);
  } catch (err: any) {
    console.error('Chat Mentor Error:', err);
    res.status(500).json({ error: 'Failed to communicate with AI Mentor.', details: err.message });
  }
});

// 6. Generate Portfolio Project Challenges
app.post('/api/generate-project', async (req, res) => {
  try {
    const { dream, phaseTitle, skillLevel } = req.body;

    const systemInstruction = `You are a Lead Project Architect at MentorVerse AI.
Generate a real-world, hands-on portfolio project challenge for someone mastering "${dream}" at level "${skillLevel || 'Intermediate'}".
Ensure the project is practical, matches typical resource constraints, and results in a tangible portfolio artifact.
Output strictly JSON conforming to the schema.`;

    const prompt = `Dream: ${dream}
Phase Context: ${phaseTitle || 'Current Roadmap Phase'}`;

    const projectSchema = {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        description: { type: Type.STRING },
        domain: { type: Type.STRING },
        difficulty: { type: Type.STRING },
        estimatedHours: { type: Type.NUMBER },
        steps: { type: Type.ARRAY, items: { type: Type.STRING } },
        deliverables: { type: Type.ARRAY, items: { type: Type.STRING } },
        evaluationCriteria: { type: Type.ARRAY, items: { type: Type.STRING } }
      },
      required: ['title', 'description', 'domain', 'difficulty', 'estimatedHours', 'steps', 'deliverables', 'evaluationCriteria']
    };

    const rawJson = await generateAIContent(prompt, systemInstruction, true, projectSchema);
    const parsed = JSON.parse(rawJson);
    res.json(parsed);
  } catch (err: any) {
    console.error('Project Generation Error:', err);
    res.status(500).json({ error: 'Failed to generate project challenge.', details: err.message });
  }
});

// 7. Recommend Curated Learning Resources
app.post('/api/recommend-resources', async (req, res) => {
  try {
    const { dream, skillLevel, learningStyle } = req.body;

    const systemInstruction = `You are a Content Curator at MentorVerse AI.
Recommend 6 top-tier learning resources for "${dream}" suited for level "${skillLevel || 'All levels'}" and learning style "${learningStyle || 'Step-by-step'}".
Include books, official documentation, free courses, YouTube channels, active communities, and seminal research papers.
Output strictly JSON conforming to the schema.`;

    const prompt = `Dream: ${dream}`;

    const resourceSchema = {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          type: { type: Type.STRING, description: 'book, doc, course, video, paper, tool, or community' },
          url: { type: Type.STRING },
          description: { type: Type.STRING },
          skillLevel: { type: Type.STRING },
          free: { type: Type.BOOLEAN }
        },
        required: ['title', 'type', 'description', 'skillLevel', 'free']
      }
    };

    const rawJson = await generateAIContent(prompt, systemInstruction, true, resourceSchema);
    const parsed = JSON.parse(rawJson);
    res.json(parsed);
  } catch (err: any) {
    console.error('Resource Recommendation Error:', err);
    res.status(500).json({ error: 'Failed to generate resource recommendations.', details: err.message });
  }
});

// 8. Generate Daily Mission
app.post('/api/daily-mission', async (req, res) => {
  try {
    const { dream, currentTopic, progressMinutes } = req.body;

    const systemInstruction = `You are an AI Mentor generating a personalized Daily Mission for a learner working toward "${dream}".
Focus topic: "${currentTopic || 'Core Fundamentals'}".
Generate a clear daily goal, estimated minutes, focus topic, revision topic, practice task, and inspiring motivational quote.
Output strictly JSON matching the schema.`;

    const prompt = `Dream: ${dream}`;

    const missionSchema = {
      type: Type.OBJECT,
      properties: {
        todayGoal: { type: Type.STRING },
        estimatedMins: { type: Type.NUMBER },
        focusTopic: { type: Type.STRING },
        revisionTopic: { type: Type.STRING },
        practiceTask: { type: Type.STRING },
        motivationalQuote: { type: Type.STRING }
      },
      required: ['todayGoal', 'estimatedMins', 'focusTopic', 'revisionTopic', 'practiceTask', 'motivationalQuote']
    };

    const rawJson = await generateAIContent(prompt, systemInstruction, true, missionSchema);
    const parsed = JSON.parse(rawJson);
    res.json(parsed);
  } catch (err: any) {
    console.error('Daily Mission Error:', err);
    res.status(500).json({ error: 'Failed to generate daily mission.', details: err.message });
  }
});

// 9. Generate Weekly Review
app.post('/api/weekly-review', async (req, res) => {
  try {
    const { dream, completedCount, totalHours, streakDays } = req.body;

    const systemInstruction = `You are an AI Mentor generating a Weekly Growth Review for a learner in "${dream}".
Stats: ${completedCount || 3} lessons completed, ${totalHours || 5} hours studied, ${streakDays || 4} day streak.
Analyze their progress, highlight strengths, identify key areas needing attention, set goals for next week, and provide a warm summary.
Output strictly JSON conforming to the schema.`;

    const prompt = `Dream: ${dream}`;

    const reviewSchema = {
      type: Type.OBJECT,
      properties: {
        hoursStudied: { type: Type.NUMBER },
        topicsCompletedCount: { type: Type.NUMBER },
        growthPercentage: { type: Type.NUMBER },
        strengthsHighlight: { type: Type.ARRAY, items: { type: Type.STRING } },
        attentionAreas: { type: Type.ARRAY, items: { type: Type.STRING } },
        nextWeekGoals: { type: Type.ARRAY, items: { type: Type.STRING } },
        mentorSummary: { type: Type.STRING }
      },
      required: ['hoursStudied', 'topicsCompletedCount', 'growthPercentage', 'strengthsHighlight', 'attentionAreas', 'nextWeekGoals', 'mentorSummary']
    };

    const rawJson = await generateAIContent(prompt, systemInstruction, true, reviewSchema);
    const parsed = JSON.parse(rawJson);
    res.json(parsed);
  } catch (err: any) {
    console.error('Weekly Review Error:', err);
    res.status(500).json({ error: 'Failed to generate weekly review.', details: err.message });
  }
});

// ==========================================
// VITE MIDDLEWARE & SERVER STARTUP
// ==========================================

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MentorVerse AI Server running on http://localhost:${PORT}`);
  });
}

startServer();
