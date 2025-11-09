import { useState, useEffect } from 'react';
import Hero from './components/Hero';
import LearningPaths from './components/LearningPaths';
import SkillRoadmap from './components/SkillRoadmap';
import Resources from './components/Resources';
import ProgressTracker from './components/ProgressTracker';
import CareerGoals from './components/CareerGoals';
import Footer from './components/Footer';
import AIAssistant from './components/AIAssistant';
import Navbar from './components/Navbar';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [showAI, setShowAI] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className={`min-h-screen transition-colors duration-500 ${
      darkMode ? 'bg-slate-900' : 'bg-white'
    }`}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Hero />
      <LearningPaths />
      <SkillRoadmap />
      <Resources />
      <ProgressTracker />
      <CareerGoals />
      <Footer />
      <AIAssistant show={showAI} setShow={setShowAI} />

      {/* Floating AI Assistant Button */}
      <button
        onClick={() => setShowAI(true)}
        className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 hover:scale-110 z-40 flex items-center justify-center group"
      >
        <svg className="w-8 h-8 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      </button>
    </div>
  );
}

export default App;
