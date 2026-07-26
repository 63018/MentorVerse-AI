import { DreamProfile, Roadmap, UserProgress, ChatMessage } from '../types';
import { PRESET_DREAMS, INITIAL_USER_PROGRESS } from './presets';

const KEYS = {
  PROFILE: 'mentorverse_profile',
  ROADMAP: 'mentorverse_roadmap',
  PROGRESS: 'mentorverse_progress',
  CHAT: 'mentorverse_chat_history',
};

export const StorageService = {
  getProfile(): DreamProfile | null {
    try {
      const data = localStorage.getItem(KEYS.PROFILE);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.error('Failed to parse stored profile:', e);
    }
    // Default to first preset if none exists yet
    return PRESET_DREAMS[0].profile;
  },

  saveProfile(profile: DreamProfile): void {
    try {
      localStorage.setItem(KEYS.PROFILE, JSON.stringify(profile));
    } catch (e) {
      console.error('Failed to save profile:', e);
    }
  },

  getRoadmap(): Roadmap | null {
    try {
      const data = localStorage.getItem(KEYS.ROADMAP);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.error('Failed to parse stored roadmap:', e);
    }
    return PRESET_DREAMS[0].roadmap;
  },

  saveRoadmap(roadmap: Roadmap): void {
    try {
      localStorage.setItem(KEYS.ROADMAP, JSON.stringify(roadmap));
    } catch (e) {
      console.error('Failed to save roadmap:', e);
    }
  },

  getProgress(): UserProgress {
    try {
      const data = localStorage.getItem(KEYS.PROGRESS);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.error('Failed to parse stored progress:', e);
    }
    return INITIAL_USER_PROGRESS;
  },

  saveProgress(progress: UserProgress): void {
    try {
      localStorage.setItem(KEYS.PROGRESS, JSON.stringify(progress));
    } catch (e) {
      console.error('Failed to save progress:', e);
    }
  },

  addXP(amount: number): UserProgress {
    const p = this.getProgress();
    p.xp += amount;
    // Calculate level: every 200 XP increases level
    p.level = Math.floor(p.xp / 200) + 1;
    this.saveProgress(p);
    return p;
  },

  completeLessonNode(nodeId: string): { roadmap: Roadmap; progress: UserProgress } {
    const roadmap = this.getRoadmap();
    const progress = this.getProgress();

    if (roadmap) {
      let foundCurrent = false;
      for (const phase of roadmap.phases) {
        for (const node of phase.nodes) {
          if (node.id === nodeId) {
            node.status = 'completed';
            if (!progress.completedLessonIds.includes(nodeId)) {
              progress.completedLessonIds.push(nodeId);
            }
            foundCurrent = true;
          } else if (foundCurrent && node.status === 'locked') {
            node.status = 'current';
            foundCurrent = false; // only unlock the next immediate node
          }
        }
      }
      this.saveRoadmap(roadmap);
    }

    progress.xp += 100;
    progress.timeInvestedMinutes += 45;
    progress.level = Math.floor(progress.xp / 200) + 1;
    this.saveProgress(progress);

    return { roadmap: roadmap!, progress };
  },

  getChatHistory(): ChatMessage[] {
    try {
      const data = localStorage.getItem(KEYS.CHAT);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.error('Failed to parse chat history:', e);
    }
    return [
      {
        id: 'msg-welcome',
        sender: 'mentor',
        text: `Welcome to your AI Mentor Workspace! I am your personal mentor for your dream. Ask me anything, request visual analogies, or ask for real-world projects to test your skills!`,
        timestamp: new Date().toISOString(),
        suggestedPrompts: [
          'Explain the current lesson simply',
          'Give me a real-world project idea',
          'How does this apply in industry?'
        ]
      }
    ];
  },

  saveChatHistory(history: ChatMessage[]): void {
    try {
      localStorage.setItem(KEYS.CHAT, JSON.stringify(history));
    } catch (e) {
      console.error('Failed to save chat history:', e);
    }
  },

  loadPresetDream(presetId: string): { profile: DreamProfile; roadmap: Roadmap } {
    const found = PRESET_DREAMS.find(p => p.id === presetId) || PRESET_DREAMS[0];
    this.saveProfile(found.profile);
    this.saveRoadmap(found.roadmap);
    return { profile: found.profile, roadmap: found.roadmap };
  },

  resetAll(): void {
    localStorage.removeItem(KEYS.PROFILE);
    localStorage.removeItem(KEYS.ROADMAP);
    localStorage.removeItem(KEYS.PROGRESS);
    localStorage.removeItem(KEYS.CHAT);
  }
};
