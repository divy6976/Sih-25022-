import React, { useState, useEffect } from 'react';
import { 
  Train, 
  Clock, 
  TrendingUp, 
  Cpu, 
  Eye, 
  CheckCircle,
  Activity,
  MessageCircle,
  AlertCircle,
  AlertTriangle,
  Wrench,
  Navigation,
  Gauge
} from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const TrainControlDashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // Dynamic system variables
  const [activeTrainId, setActiveTrainId] = useState('8456');
  const [trainStatus, setTrainStatus] = useState('Delayed');
  const [trainSpeed, setTrainSpeed] = useState(45);
  const [delayTime, setDelayTime] = useState(15);
  
  const [averageDelay, setAverageDelay] = useState(4.2);
  const [delayedTrains, setDelayedTrains] = useState(12);
  
  const [dailyThroughput, setDailyThroughput] = useState(10000);
  const [hourlyThroughput, setHourlyThroughput] = useState(500);
  
  const [memoryUtilization, setMemoryUtilization] = useState(55);
  const [cpuUtilization, setCpuUtilization] = useState(76);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Simulate dynamic data updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Update train metrics randomly
      setTrainSpeed(prev => Math.max(30, Math.min(80, prev + Math.floor(Math.random() * 11) - 5)));
      setDelayTime(prev => Math.max(0, prev + Math.floor(Math.random() * 5) - 2));
      setAverageDelay(prev => Math.max(0, prev + (Math.random() * 0.4 - 0.2)));
      setDelayedTrains(prev => Math.max(0, prev + Math.floor(Math.random() * 3) - 1));
      
      // Update throughput
      setDailyThroughput(prev => prev + Math.floor(Math.random() * 21) - 10);
      setHourlyThroughput(prev => Math.max(400, prev + Math.floor(Math.random() * 21) - 10));
      
      // Update resource utilization
      setMemoryUtilization(prev => Math.max(30, Math.min(95, prev + Math.floor(Math.random() * 11) - 5)));
      setCpuUtilization(prev => Math.max(40, Math.min(95, prev + Math.floor(Math.random() * 11) - 5)));
      
      // Occasionally change train status
      if (Math.random() < 0.1) {
        const statuses = ['Delayed', 'On Time', 'Early'];
        setTrainStatus(statuses[Math.floor(Math.random() * statuses.length)]);
      }
    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval);
  }, []);

  // AI Recommendations data from the AI recommendations page
  const recommendations = [
    {
      id: 1,
      title: 'Reschedule',
      subtitle: 'Overlap in schedule',
      affectedTrains: ['A123', 'C789'],
      solution: 'Shift train times',
      priority: 'High',
      confidence: '0.93% confidence',
      status: 'Pending',
      type: 'schedule'
    },
    {
      id: 2,
      title: 'Maintenance',
      subtitle: 'Maintenance required',
      affectedTrains: ['E654', 'F987'],
      solution: 'Schedule maintenance during night',
      priority: 'High',
      confidence: '0.7% confidence',
      status: 'Accepted',
      type: 'maintenance'
    },
    {
      id: 3,
      title: 'Reroute',
      subtitle: 'Delay in Express Train',
      affectedTrains: ['B456'],
      solution: 'Reroute through alternative track',
      priority: 'Low',
      confidence: '0.88% confidence',
      status: 'Pending',
      type: 'routing'
    },
    {
      id: 4,
      title: 'Speed Adjustment',
      subtitle: 'Track congestion detected',
      affectedTrains: ['D321', 'G555'],
      solution: 'Reduce speed on section 4-7',
      priority: 'Medium',
      confidence: '0.85% confidence',
      status: 'Rejected',
      type: 'speed'
    }
  ];

  // Filter active conflicts (pending recommendations)
  const activeConflicts = recommendations.filter(rec => rec.status === 'Pending');
  const totalConflicts = activeConflicts.length;
  const highPriorityConflicts = activeConflicts.filter(rec => rec.priority === 'High').length;
  const mediumPriorityConflicts = activeConflicts.filter(rec => rec.priority === 'Medium').length;
  const lowPriorityConflicts = activeConflicts.filter(rec => rec.priority === 'Low').length;

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High':
        return 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800';
      case 'Medium':
        return 'text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800';
      case 'Low':
        return 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800';
      default:
        return 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800';
    }
  };

  const getPriorityIcon = (type, priority) => {
    const iconClass = `w-4 h-4 ${priority === 'High' ? 'text-red-600 dark:text-red-400' : 
                                 priority === 'Medium' ? 'text-yellow-600 dark:text-yellow-400' : 'text-green-600 dark:text-green-400'}`;
    
    switch (type) {
      case 'schedule':
        return <Clock className={iconClass} />;
      case 'maintenance':
        return <Wrench className={iconClass} />;
      case 'routing':
        return <Navigation className={iconClass} />;
      case 'speed':
        return <Gauge className={iconClass} />;
      default:
        return <AlertTriangle className={iconClass} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 text-slate-800 dark:text-slate-200 transition-all duration-300">
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 shadow-soft border-b border-slate-200 dark:border-slate-700 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-medium">
                <Train className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-200">Railway Control System</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">Smart Infrastructure Hub</p>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <nav className="flex items-center space-x-8">
                <a href="#" className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium border-b-2 border-blue-600 dark:border-blue-400 pb-1">Dashboard</a>
                <a href="#" className="text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 font-medium transition-colors">Time-Distance</a>
                <a href="#" className="text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 font-medium transition-colors">Track Layout</a>
                <a href="#" className="text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 font-medium transition-colors">AI Recommendations</a>
              </nav>
              <div className="flex items-center space-x-4">
                <ThemeToggle />
                <button className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-2 rounded-lg hover:from-blue-600 hover:to-blue-700 shadow-medium transition-all duration-200 font-medium">
                  Log In
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Control Center Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-200 mb-2">Control Center</h2>
            <p className="text-slate-600 dark:text-slate-400">Real-time railway traffic monitoring and management</p>
          </div>
          <div className="flex items-center space-x-3 bg-white dark:bg-slate-800 rounded-lg px-4 py-3 shadow-soft border border-slate-200 dark:border-slate-700">
            <div className={`w-3 h-3 rounded-full animate-pulse ${totalConflicts > 0 ? 'bg-red-500' : 'bg-green-500'}`}></div>
            <span className={`font-medium ${totalConflicts > 0 ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>
              {totalConflicts > 0 ? `${totalConflicts} Active Conflicts` : 'System Operational'}
            </span>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Active Trains */}
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-soft border border-slate-200 dark:border-slate-700 hover:shadow-medium transition-all duration-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-slate-700 dark:text-slate-300 font-semibold text-lg">Active Trains</h3>
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                <Train className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-slate-800 dark:text-slate-200">{activeTrainId}</span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  trainStatus === 'Delayed' ? 'bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300' : 
                  trainStatus === 'On Time' ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300' : 
                  'bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300'
                }`}>
                  {trainStatus}
                </span>
              </div>
              <div className="text-slate-600 dark:text-slate-400 text-sm">Speed: {trainSpeed} km/h</div>
              <div className="text-orange-600 dark:text-orange-400 text-sm font-medium">Delay: {delayTime} min</div>
            </div>
          </div>

          {/* Delay Metrics */}
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-soft border border-slate-200 dark:border-slate-700 hover:shadow-medium transition-all duration-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-slate-700 dark:text-slate-300 font-semibold text-lg">Delay Metrics</h3>
              <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-orange-600 dark:text-orange-400" />
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-slate-600 dark:text-slate-400">Average Delay</span>
                <span className="text-2xl font-bold text-slate-800 dark:text-slate-200">{averageDelay.toFixed(1)} min</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600 dark:text-slate-400">Delayed Trains</span>
                <span className="text-2xl font-bold text-orange-600 dark:text-orange-400">{delayedTrains}</span>
              </div>
            </div>
          </div>

          {/* Throughput */}
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-soft border border-slate-200 dark:border-slate-700 hover:shadow-medium transition-all duration-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-slate-700 dark:text-slate-300 font-semibold text-lg">Throughput</h3>
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-slate-600 dark:text-slate-400">Daily Throughput</span>
                <span className="text-2xl font-bold text-slate-800 dark:text-slate-200">{dailyThroughput.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600 dark:text-slate-400">Hourly Throughput</span>
                <span className="text-2xl font-bold text-slate-800 dark:text-slate-200">{hourlyThroughput}</span>
              </div>
            </div>
          </div>

          {/* Resources */}
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-soft border border-slate-200 dark:border-slate-700 hover:shadow-medium transition-all duration-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-slate-700 dark:text-slate-300 font-semibold text-lg">System Resources</h3>
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-slate-600 dark:text-slate-400 text-sm">Memory Utilization</span>
                  <span className="text-slate-800 dark:text-slate-200 text-sm font-medium">{memoryUtilization}%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-1000" style={{width: `${memoryUtilization}%`}}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-slate-600 dark:text-slate-400 text-sm">CPU Utilization</span>
                  <span className="text-slate-800 dark:text-slate-200 text-sm font-medium">{cpuUtilization}%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                  <div className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full transition-all duration-1000" style={{width: `${cpuUtilization}%`}}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Real-time Alerts */}
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-soft border border-slate-200 dark:border-slate-700 hover:shadow-medium transition-all duration-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-slate-700 dark:text-slate-300 font-semibold text-lg">Real-time Alerts</h3>
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full animate-pulse ${totalConflicts > 0 ? 'bg-red-500' : 'bg-green-500'}`}></div>
                <span className={`text-xs font-medium ${totalConflicts > 0 ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>LIVE</span>
              </div>
            </div>
            <div className="space-y-3 max-h-32 overflow-y-auto">
              {totalConflicts > 0 ? (
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-2 bg-red-50 dark:bg-red-900/20 rounded-lg">
                    <span className="text-red-700 dark:text-red-300 text-sm font-medium">High Priority</span>
                    <span className="text-red-700 dark:text-red-300 font-bold text-lg">{highPriorityConflicts}</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                    <span className="text-yellow-700 dark:text-yellow-300 text-sm font-medium">Medium Priority</span>
                    <span className="text-yellow-700 dark:text-yellow-300 font-bold text-lg">{mediumPriorityConflicts}</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <span className="text-green-700 dark:text-green-300 text-sm font-medium">Low Priority</span>
                    <span className="text-green-700 dark:text-green-300 font-bold text-lg">{lowPriorityConflicts}</span>
                  </div>
                </div>
              ) : (
                <div className="text-center py-6">
                  <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
                  <span className="text-green-600 dark:text-green-400 text-sm font-medium">All Clear</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          {/* Track Overview */}
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-soft border border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200">Track Overview</h2>
              <a 
                href="https://indiarailinfo.com/atlas"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
              >
                View Full Layout
              </a>
            </div>

            {/* Static Image */}
            <div className="w-full">
              <img
                src="/maps/railmap.svg"
                alt="Railway Map"
                className="w-full h-[250px] object-cover rounded-lg border border-slate-200 dark:border-slate-700 shadow-soft"
              />
            </div>
          </div>

          {/* Active Conflicts Detection */}
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-soft border border-slate-200 dark:border-slate-700 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200">Active Conflicts</h3>
              <button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-4 py-2 rounded-lg text-sm transition-all duration-200 font-medium">
                AI Recommendations
              </button>
            </div>
            <div className="flex-1 overflow-y-auto space-y-4">
              {activeConflicts.length > 0 ? (
                activeConflicts
                  .sort((a, b) => {
                    const priorityOrder = { 'High': 3, 'Medium': 2, 'Low': 1 };
                    return priorityOrder[b.priority] - priorityOrder[a.priority];
                  })
                  .map((conflict, index) => (
                    <div key={conflict.id} className={`border rounded-lg p-4 ${
                      conflict.priority === 'High' ? 'border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20' :
                      conflict.priority === 'Medium' ? 'border-yellow-200 dark:border-yellow-800 bg-yellow-50 dark:bg-yellow-900/20' :
                      'border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20'
                    }`}>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          {getPriorityIcon(conflict.type, conflict.priority)}
                          <span className="font-semibold text-slate-800 dark:text-slate-200">{conflict.title}</span>
                        </div>
                        <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                          conflict.priority === 'High' ? 'bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300' :
                          conflict.priority === 'Medium' ? 'bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300' :
                          'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
                        }`}>
                          {conflict.priority}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">{conflict.subtitle}</p>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {conflict.affectedTrains.map((train, idx) => (
                          <span key={idx} className="text-xs bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 py-1 rounded-md font-medium">
                            {train}
                          </span>
                        ))}
                      </div>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{conflict.solution}</p>
                    </div>
                  ))
              ) : (
                <div className="flex flex-col items-center justify-center py-12">
                  <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
                  <span className="text-green-600 dark:text-green-400 text-lg font-semibold">No Active Conflicts</span>
                  <span className="text-slate-500 dark:text-slate-400 text-sm mt-2">All systems running smoothly</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Chat Bot Button */}
      <button className="fixed bottom-6 right-6 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white p-4 rounded-full shadow-large transition-all duration-200 hover:scale-105">
        <MessageCircle className="w-6 h-6" />
        <span className="sr-only">Chat Bot</span>
      </button>
    </div>
  );
};

export default TrainControlDashboard;




