import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import LandingPage    from './components/LandingPage';
import Questionnaire  from './components/Questionnaire';
import StoryBook      from './components/StoryBook';
import MagicBackground from './components/MagicBackground';

function Layout() {
  const location = useLocation();
  const isStoryBook = location.pathname === '/storybook';

  return (
    <div className={isStoryBook ? 'storybook-page' : 'magic-page'}>
      {!isStoryBook && <MagicBackground />}
      <Routes>
        <Route path="/"           element={<LandingPage />} />
        <Route path="/questions"  element={<Questionnaire />} />
        <Route path="/storybook"  element={<StoryBook />} />
        <Route path="*"           element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
