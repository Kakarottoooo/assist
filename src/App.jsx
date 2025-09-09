import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/common/Navigation';
import ChatInterface from './components/chat/ChatInterface';
import MemoSystem from './components/memo/MemoSystem';
import CalendarView from './components/calendar/CalendarView';
import GoalsList from './components/goals/GoalsList';
import NetworkVisualization from './components/network/NetworkVisualization';
import FinancialTracker from './components/finance/FinancialTracker';
import HabitsOverview from './components/habits/HabitsOverview';
import './styles/globals.css';

function App() {
  const [currentView, setCurrentView] = useState('chat');

  return (
    <Router>
      <div className="min-h-screen particles-bg">
        <Navigation currentView={currentView} setCurrentView={setCurrentView} />
        <main className="container mx-auto px-4 py-8 relative z-10">
          <Routes>
            <Route path="/" element={<ChatInterface />} />
            <Route path="/chat" element={<ChatInterface />} />
            <Route path="/memo" element={<MemoSystem />} />
            <Route path="/calendar" element={<CalendarView />} />
            <Route path="/goals" element={<GoalsList />} />
            <Route path="/network" element={<NetworkVisualization />} />
            <Route path="/finance" element={<FinancialTracker />} />
            <Route path="/habits" element={<HabitsOverview />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
