import { DreamProfile, Roadmap, UserProgress } from '../types';

export interface PresetDream {
  id: string;
  dream: string;
  tagline: string;
  domain: string;
  iconName: string;
  profile: DreamProfile;
  roadmap: Roadmap;
}

export const PRESET_DREAMS: PresetDream[] = [
  {
    id: 'ai-engineer',
    dream: 'Become AI Engineer',
    tagline: 'Master LLMs, Neural Networks, PyTorch & Autonomous Agents',
    domain: 'Artificial Intelligence',
    iconName: 'BrainCircuit',
    profile: {
      id: 'ai-engineer-profile',
      dream: 'Become AI Engineer',
      domain: 'Artificial Intelligence',
      reason: 'Career',
      skillLevel: 'Beginner',
      studyTime: '1 Hour',
      targetDuration: '3 Months',
      createdAt: new Date().toISOString(),
      dailyGoalMins: 60,
      motivationalQuote: '"Intelligence is the ultimate leverage. Build systems that reason."'
    },
    roadmap: {
      id: 'roadmap-ai-engineer',
      dreamTitle: 'Become AI Engineer',
      domain: 'Artificial Intelligence',
      description: 'From Python fundamentals and matrix calculus to Transformer architectures and production RAG agents.',
      totalEstimatedHours: 120,
      phases: [
        {
          id: 'phase-1',
          title: 'Phase 1: Foundations & Python for AI',
          description: 'Core mathematics, vectorized linear algebra with NumPy, and tensor fundamentals.',
          nodes: [
            {
              id: 'node-1-1',
              phaseId: 'phase-1',
              title: 'Python for AI & Tensors',
              summary: 'Learn Python data structures, list comprehensions, NumPy vectorization, and PyTorch tensors.',
              duration: '1.5 Hours',
              difficulty: 'Beginner',
              status: 'completed',
              miniProject: 'Build a Vector Similarity Calculator for semantic matching.',
              milestone: 'Comfortable operating with multi-dimensional tensors.'
            },
            {
              id: 'node-1-2',
              phaseId: 'phase-1',
              title: 'Linear Algebra & Matrix Operations',
              summary: 'Dot products, matrix multiplication, eigenvalues, and how weights alter vector space.',
              duration: '2 Hours',
              difficulty: 'Beginner',
              status: 'current',
              miniProject: 'Implement Matrix Multiplication from scratch and compare with PyTorch benchmark.',
              milestone: 'Grasp geometric intuition of neural network weight transformations.'
            },
            {
              id: 'node-1-3',
              phaseId: 'phase-1',
              title: 'Calculus & Automatic Differentiation',
              summary: 'Derivatives, gradients, partial derivatives, loss landscapes, and backpropagation mechanics.',
              duration: '2 Hours',
              difficulty: 'Beginner',
              status: 'locked',
              miniProject: 'Code Micro-Grad: A miniature autograd engine in Python.',
              milestone: 'Understand how backpropagation calculates gradients.'
            }
          ]
        },
        {
          id: 'phase-2',
          title: 'Phase 2: Deep Learning & Neural Nets',
          description: 'Multi-layer perceptrons, activation functions, loss functions, and optimization.',
          nodes: [
            {
              id: 'node-2-1',
              phaseId: 'phase-2',
              title: 'Multi-Layer Perceptrons & Softmax',
              summary: 'Dense neural layers, ReLU, Sigmoid, Cross-Entropy loss, and SGD optimizers.',
              duration: '2.5 Hours',
              difficulty: 'Intermediate',
              status: 'locked',
              miniProject: 'Train a digit classifier on MNIST with 98% accuracy.',
              milestone: 'First trained deep learning model from scratch.'
            },
            {
              id: 'node-2-2',
              phaseId: 'phase-2',
              title: 'Transformer Mechanics & Self-Attention',
              summary: 'Query, Key, Value matrices, Scaled Dot-Product Attention, and Positional Embeddings.',
              duration: '3 Hours',
              difficulty: 'Intermediate',
              status: 'locked',
              miniProject: 'Build a Single-Head Self-Attention module in PyTorch.',
              milestone: 'Understand the core engine behind modern LLMs.'
            }
          ]
        },
        {
          id: 'phase-3',
          title: 'Phase 3: LLMs, RAG & Autonomous Agents',
          description: 'Prompt engineering, vector search databases, chunking strategies, and multi-agent tool calling.',
          nodes: [
            {
              id: 'node-3-1',
              phaseId: 'phase-3',
              title: 'Retrieval-Augmented Generation (RAG)',
              summary: 'Document parsing, vector embeddings, cosine distance, and hybrid search pipelines.',
              duration: '3.5 Hours',
              difficulty: 'Advanced',
              status: 'locked',
              miniProject: 'Build a Private PDF Q&A Search Engine with Gemini embeddings.',
              milestone: 'Deploy production-grade contextual AI search.'
            },
            {
              id: 'node-3-2',
              phaseId: 'phase-3',
              title: 'Autonomous Tool-Calling Agents',
              summary: 'ReAct pattern, Function Calling, memory state persistence, and guardrails.',
              duration: '4 Hours',
              difficulty: 'Advanced',
              status: 'locked',
              miniProject: 'Create a Multi-Tool Research Assistant capable of web search and code execution.',
              milestone: 'Full Mastery of AI Agent Architecture.'
            }
          ]
        }
      ]
    }
  },
  {
    id: 'film-director',
    dream: 'Become Film Director',
    tagline: 'Visual Storytelling, Cinematography, Scene Blocking & Editing',
    domain: 'Film & Cinema',
    iconName: 'Clapperboard',
    profile: {
      id: 'film-director-profile',
      dream: 'Become Film Director',
      domain: 'Film & Cinema',
      reason: 'Passion',
      skillLevel: 'Beginner',
      studyTime: '1 Hour',
      targetDuration: '3 Months',
      createdAt: new Date().toISOString(),
      dailyGoalMins: 45,
      motivationalQuote: '"Cinema is a matter of what\'s in the frame and what\'s out."'
    },
    roadmap: {
      id: 'roadmap-film-director',
      dreamTitle: 'Become Film Director',
      domain: 'Film & Cinema',
      description: 'Master screenwriting, visual grammar, camera movement, directing actors, and narrative pacing.',
      totalEstimatedHours: 90,
      phases: [
        {
          id: 'p-film-1',
          title: 'Phase 1: Visual Grammar & Camera Language',
          description: 'Shot types, composition rule of thirds, focal lengths, and camera movement psychology.',
          nodes: [
            {
              id: 'n-film-1-1',
              phaseId: 'p-film-1',
              title: 'Frame Composition & Shot Types',
              summary: 'Wide, medium, close-up, Dutch angle, and high/low camera positions.',
              duration: '1 Hour',
              difficulty: 'Beginner',
              status: 'completed',
              miniProject: 'Storyboard a 3-shot dramatic dialogue sequence.',
              milestone: 'Master visual shot selection for emotional resonance.'
            },
            {
              id: 'n-film-1-2',
              phaseId: 'p-film-1',
              title: 'Lens Choice & Depth of Field',
              summary: 'How 24mm vs 50mm vs 85mm lenses distort perspective, depth of field, and intimacy.',
              duration: '1.5 Hours',
              difficulty: 'Beginner',
              status: 'current',
              miniProject: 'Shoot 3 photos of the same subject using different focal compression.',
              milestone: 'Understand lens psychology in visual storytelling.'
            }
          ]
        },
        {
          id: 'p-film-2',
          title: 'Phase 2: Directing Actors & Scene Blocking',
          description: 'Subtext, beats, action verbs, spatial blocking, and the 180-degree rule.',
          nodes: [
            {
              id: 'n-film-2-1',
              phaseId: 'p-film-2',
              title: 'Subtext & Character Objectives',
              summary: 'Translating written scripts into psychological needs, obstacles, and active verbs.',
              duration: '2 Hours',
              difficulty: 'Intermediate',
              status: 'locked',
              miniProject: 'Analyze scene subtext in a classic script segment.',
              milestone: 'Direct actors toward emotional truth rather than line delivery.'
            },
            {
              id: 'n-film-2-2',
              phaseId: 'p-film-2',
              title: 'Scene Blocking & Camera Mechanics',
              summary: 'Arranging characters in 3D space, axis of action (180 degree line), and dolly tracks.',
              duration: '2.5 Hours',
              difficulty: 'Intermediate',
              status: 'locked',
              miniProject: 'Block a 2-person tension scene in an overhead floor diagram.',
              milestone: 'Master spatial choreography for cinematic momentum.'
            }
          ]
        }
      ]
    }
  },
  {
    id: 'ancient-history',
    dream: 'Learn Ancient History',
    tagline: 'Civilizations, Archaeological Artifacts, Trade Routes & Myths',
    domain: 'History & Archeology',
    iconName: 'Landmark',
    profile: {
      id: 'ancient-history-profile',
      dream: 'Learn Ancient History',
      domain: 'History & Archeology',
      reason: 'Curiosity',
      skillLevel: 'Beginner',
      studyTime: '30 Minutes',
      targetDuration: '1 Month',
      createdAt: new Date().toISOString(),
      dailyGoalMins: 30,
      motivationalQuote: '"To be ignorant of what occurred before you were born is to remain forever a child."'
    },
    roadmap: {
      id: 'roadmap-ancient-history',
      dreamTitle: 'Learn Ancient History',
      domain: 'History & Archeology',
      description: 'Journey through Mesopotamia, Ancient Egypt, the Indus Valley, Classical Greece, and Rome.',
      totalEstimatedHours: 40,
      phases: [
        {
          id: 'p-hist-1',
          title: 'Phase 1: Cradle of Civilizations (Mesopotamia & Egypt)',
          description: 'Cuneiform script, Ziggurats, Pharaohs, irrigation systems, and the Code of Hammurabi.',
          nodes: [
            {
              id: 'n-hist-1-1',
              phaseId: 'p-hist-1',
              title: 'Sumerians & Cuneiform Writing',
              summary: 'How agricultural surplus led to city-states, trade records, and the birth of written history in Uruk.',
              duration: '45 Minutes',
              difficulty: 'Beginner',
              status: 'completed',
              miniProject: 'Decipher a basic clay tablet cuneiform transaction.',
              milestone: 'Grasp the transition from prehistory to recorded human civilization.'
            },
            {
              id: 'n-hist-1-2',
              phaseId: 'p-hist-1',
              title: 'Old Kingdom Egypt & Pyramid Builders',
              summary: 'Divine monarchy, Papyrus scrolls, Nile flooding cycles, and funerary architecture.',
              duration: '1 Hour',
              difficulty: 'Beginner',
              status: 'current',
              miniProject: 'Create a comparative timeline of Giza pyramid construction vs Sumerian city states.',
              milestone: 'Understand the political statecraft of ancient god-kings.'
            }
          ]
        }
      ]
    }
  }
];

export const INITIAL_USER_PROGRESS: UserProgress = {
  xp: 450,
  level: 3,
  streakDays: 4,
  streakLastUpdated: new Date().toISOString(),
  completedLessonIds: ['node-1-1', 'n-film-1-1', 'n-hist-1-1'],
  completedProjectIds: [],
  badges: [
    {
      id: 'badge-first-step',
      name: 'Journey Initiated',
      description: 'Set your first dream and generated an adaptive AI roadmap.',
      iconName: 'Compass',
      unlockedAt: new Date().toISOString()
    },
    {
      id: 'badge-4-streak',
      name: 'Consistency Fire',
      description: 'Maintained a 4-day active learning streak.',
      iconName: 'Flame',
      unlockedAt: new Date().toISOString()
    },
    {
      id: 'badge-first-lesson',
      name: 'First Milestone',
      description: 'Successfully completed your first AI lesson & quiz.',
      iconName: 'CheckCircle2',
      unlockedAt: new Date().toISOString()
    }
  ],
  knowledgeMap: {
    'Python Tensors': 'mastered',
    'Matrix Transformations': 'improving',
    'Calculus Derivatives': 'weak',
    'Frame Composition': 'mastered',
    'Cuneiform Script': 'mastered'
  },
  timeInvestedMinutes: 210
};
