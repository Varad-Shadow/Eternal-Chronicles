import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ChronicleGlass from './components/chronicle/ChronicleGlass';
import Questionnaire from './components/chronicle/Questionnaire';
import StoryBook from './components/chronicle/StoryBook';

function App() {
  return (
    <div className="min-h-screen text-white font-sans selection:bg-amber-500/30">
      <Routes>
        <Route path="/" element={<ChronicleGlass />} />
        <Route path="/assessment" element={<Questionnaire />} />
        <Route path="/results" element={<StoryBook />} />
      </Routes>
    </div>
  );
}

export default App;
