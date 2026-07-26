import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { DashboardPage } from './pages/DashboardPage';
import { RoadmapPage } from './pages/RoadmapPage';
import { DailyLearningPage } from './pages/DailyLearningPage';
import { MentorWorkspacePage } from './pages/MentorWorkspacePage';
import { AssessmentPage } from './pages/AssessmentPage';
import { ProgressPage } from './pages/ProgressPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ResourceLibraryPage } from './pages/ResourceLibraryPage';
import { ProfilePage } from './pages/ProfilePage';
import { CommunityPage } from './pages/CommunityPage';
import { StorageService } from './services/storage';

export default function App() {
  useEffect(() => {
    // Bootstrap initial preset dream if user has no profile saved
    const profile = StorageService.getProfile();
    if (!profile) {
      StorageService.loadPresetDream('ai-engineer');
    }
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/roadmap" element={<RoadmapPage />} />
        <Route path="/lesson" element={<DailyLearningPage />} />
        <Route path="/mentor" element={<MentorWorkspacePage />} />
        <Route path="/assessment" element={<AssessmentPage />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/resources" element={<ResourceLibraryPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/community" element={<CommunityPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
