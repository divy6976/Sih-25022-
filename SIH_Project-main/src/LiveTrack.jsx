
import React, { useState, useEffect } from 'react';
import { 
  Train, 
  Clock,
  MessageCircle,
  Activity,
  CheckCircle2,
  Zap
} from 'lucide-react';

const LiveTrackLayout = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeNetworkStatus, setActiveNetworkStatus] = useState('ALL');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  const allTrackLines = [
    { id: 1, name: 'Southern Pass', trains: 1, rating: 'Satisfactory', ratingColor: 'text-green-400', condition: 'BUSY' },
    { id: 2, name: 'Central Line', trains: 2, rating: 'Good', ratingColor: 'text-green-400', condition: 'BUSY' },
    { id: 3, name: 'Northern Spur', trains: 0, rating: 'Poor', ratingColor: 'text-red-400', condition: 'CRITICAL' },
    { id: 4, name: 'Eastern Line', trains: 0, rating: 'Satisfactory', ratingColor: 'text-green-400', condition: 'NORMAL' },
    { id: 5, name: 'Western Loop', trains: 1, rating: 'Good', ratingColor: 'text-green-400', condition: 'BUSY' },
    { id: 6, name: 'Metro Transit', trains: 0, rating: 'Good', ratingColor: 'text-green-400', condition: 'NORMAL' },
    { id: 7, name: 'Express Route', trains: 3, rating: 'Critical', ratingColor: 'text-red-400', condition: 'CRITICAL' },
    { id: 8, name: 'Suburban Line', trains: 1, rating: 'Good', ratingColor: 'text-green-400', condition: 'NORMAL' },
    { id: 9, name: 'Freight Corridor', trains: 2, rating: 'Satisfactory', ratingColor: 'text-green-400', condition: 'BUSY' }
  ];

  const filteredTrackLines = allTrackLines.filter(line => {
    if (activeNetworkStatus === 'ALL') return true;
    if (activeNetworkStatus === 'NORMAL') return line.condition === 'NORMAL';
    if (activeNetworkStatus === 'BUSY') return line.condition === 'BUSY';
    if (activeNetworkStatus === 'CRITICAL') return line.condition === 'CRITICAL';
    return true;
  });

  const systemStatus = [
    { label: 'Active Trains', value: allTrackLines.reduce((sum, line) => sum + line.trains, 0).toString(), color: 'text-cyan-400' },
    { label: 'Occupied Segments', value: allTrackLines.filter(line => line.trains > 0).length.toString(), color: 'text-yellow-400' },
    { label: 'System Efficiency', value: '96.2%', color: 'text-green-400' }
  ];

  const networkStatuses = [
    { name: 'ALL', color: 'text-cyan-400', active: activeNetworkStatus === 'ALL' },
    { name: 'NORMAL', color: 'text-green-400', active: activeNetworkStatus === 'NORMAL' },
    { name: 'BUSY', color: 'text-yellow-400', active: activeNetworkStatus === 'BUSY' },
    { name: 'CRITICAL', color: 'text-red-400', active: activeNetworkStatus === 'CRITICAL' }
  ];

  const renderTrains = (trainCount) => {
    const trains = [];
    for (let i = 0; i < trainCount; i++) {
      const leftPosition = 20 + (i * 25); // Distribute trains across the track
      trains.push(
        <div 
          key={i}
          className="absolute top-0 w-6 h-2 bg-red-500 rounded animate-pulse"
          style={{ left: `${leftPosition}%` }}
        ></div>
      );
    }
    return trains;
  };

  return (
    <>
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 text-slate-800">
        
      {/* Header */}
      <header className="bg-white shadow-soft border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-medium">
                <Train className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-800">Live Track Monitoring</h1>
                <p className="text-sm text-slate-500">Real-time railway network status</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex gap-8">
          {/* Main Content */}
          <div className="flex-1">
            {/* Live Track Layout Header */}
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-3xl font-bold text-slate-800 mb-2">Live Track Layout</h2>
                <p className="text-slate-600">Real-time monitoring of railway network status</p>
              </div>
            </div>

            {/* Network Status */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-800">Network Status</h3>
                <div className="flex space-x-4">
                  {networkStatuses.map((status, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveNetworkStatus(status.name)}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                        status.active 
                          ? 'bg-blue-100 text-blue-700 shadow-soft' 
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      <div className={`w-3 h-3 rounded-full ${status.active ? 'bg-blue-500 animate-pulse' : 'bg-slate-400'}`}></div>
                      <span className="font-medium">{status.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Track Lines */}
            <div className="space-y-4">
              <div className="mb-6 p-4 bg-white rounded-lg shadow-soft border border-slate-200">
                <div className="flex items-center space-x-8 text-sm">
                  <span className="inline-flex items-center">
                    <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
                    <span className="text-slate-600 font-medium">Free Track</span>
                  </span>
                  <span className="inline-flex items-center">
                    <span className="w-3 h-3 bg-red-500 rounded-full mr-2"></span>
                    <span className="text-slate-600 font-medium">Train Position</span>
                  </span>
                </div>
              </div>

              {filteredTrackLines.map((line, index) => (
                <div key={line.id} className="bg-white border border-slate-200 rounded-xl p-6 shadow-soft hover:shadow-medium transition-all duration-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`w-4 h-4 rounded-full ${line.trains > 0 ? 'bg-yellow-500 animate-pulse' : 'bg-green-500'}`}></div>
                      <span className="text-slate-800 font-semibold text-lg">{line.name}</span>
                      <span className={`text-sm px-3 py-1 rounded-full font-medium ${
                        line.trains > 0 ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                      }`}>
                        {line.trains > 0 ? `${line.trains} Train${line.trains > 1 ? 's' : ''}` : 'Free'}
                      </span>
                    </div>
                    
                    {/* Track visualization */}
                    <div className="flex-1 mx-8">
                      <div className="relative h-3 bg-slate-200 rounded-full">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full opacity-30"></div>
                        {renderTrains(line.trains)}
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                      <span className={`text-sm px-3 py-1 rounded-full font-medium ${
                        line.ratingColor === 'text-green-400' ? 'bg-green-100 text-green-700' : 
                        line.ratingColor === 'text-red-400' ? 'bg-red-100 text-red-700' : 
                        'bg-yellow-100 text-yellow-700'
                      }`}>{line.rating}</span>
                      <div className="flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full ${
                          line.ratingColor === 'text-green-400' ? 'bg-green-500' : 
                          line.ratingColor === 'text-red-400' ? 'bg-red-500' : 
                          'bg-yellow-500'
                        }`}></div>
                        <span className="text-slate-600 text-sm font-medium">
                          {line.condition}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

          {/* Right Sidebar */}
          <div className="w-80 space-y-6">
            {/* Current Time */}
            <div className="bg-white rounded-xl p-6 shadow-soft border border-slate-200">
              <h3 className="text-slate-800 font-bold mb-4 flex items-center">
                <Clock className="w-5 h-5 mr-2 text-blue-600" />
                Current Time
              </h3>
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="text-slate-800 font-mono text-lg">{formatTime(currentTime)}</div>
              </div>
            </div>

            {/* Live Status */}
            <div className="bg-white rounded-xl p-6 shadow-soft border border-slate-200">
              <h3 className="text-slate-800 font-bold mb-4">Live Status</h3>
              <div className="space-y-4">
                <div className="bg-slate-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Activity className="w-5 h-5 text-blue-600" />
                    <span className="text-slate-600 text-sm font-medium">Status</span>
                  </div>
                  <div className="text-green-600 font-mono flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                    LIVE
                  </div>
                </div>
                
                <div className="bg-slate-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Zap className="w-5 h-5 text-blue-600" />
                    <span className="text-slate-600 text-sm font-medium">Filter</span>
                  </div>
                  <div className="text-slate-800 font-mono">{activeNetworkStatus}</div>
                </div>
              </div>
            </div>

            {/* System Health */}
            <div className="bg-white rounded-xl p-6 shadow-soft border border-slate-200">
              <h3 className="text-slate-800 font-bold mb-4">System Health</h3>
              <div className="space-y-4">
                {systemStatus.map((item, index) => (
                  <div key={index} className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                    <span className="text-slate-600 text-sm font-medium">{item.label}</span>
                    <span className={`font-bold text-lg ${
                      item.color === 'text-cyan-400' ? 'text-blue-600' :
                      item.color === 'text-yellow-400' ? 'text-yellow-600' :
                      'text-green-600'
                    }`}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Bot Button */}
      <button className="fixed bottom-6 right-6 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white p-4 rounded-full shadow-large transition-all duration-200 hover:scale-105">
        <MessageCircle className="w-6 h-6" />
        <span className="sr-only">Chat Bot</span>
      </button>
    </>
  );
};

export default LiveTrackLayout;