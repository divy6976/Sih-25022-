import './App.css';
import { ThemeProvider } from './ThemeContext';
import TrainControlDashboard from "./Dashboard.jsx";
import LiveTrackLayout from './LiveTrack.jsx';
import AIRecommendationsDashboard from './AiRecommendations.jsx';
import TimeDistanceGraph from './TimeDistance.jsx';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 transition-all duration-300">
        <TrainControlDashboard />
        <div className="border-t border-slate-200 dark:border-slate-700">
          <TimeDistanceGraph />
        </div>
        <div className="border-t border-slate-200 dark:border-slate-700">
          <LiveTrackLayout />
        </div>
        <div className="border-t border-slate-200 dark:border-slate-700">
          <AIRecommendationsDashboard />
        </div>
      </div>
    </ThemeProvider>
  )
}

export default App
