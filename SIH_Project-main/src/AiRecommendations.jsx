import React, { useState, useMemo } from 'react';
import { 
  Train, 
  AlertTriangle, 
  Clock, 
  Activity,
  ChevronDown,
  Filter
} from 'lucide-react';


const AIRecommendationsDashboard = () => {
  const [priorityFilter, setPriorityFilter] = useState('All Priorities');
  const [statusFilter, setStatusFilter] = useState('All Statuses');
  const [openImpactAnalysis, setOpenImpactAnalysis] = useState({});

  const recommendations = [
    {
      id: 1,
      title: 'Reschedule',
      subtitle: 'Overlap in schedule',
      affectedTrains: ['A123', 'C789'],
      solution: 'Shift train times',
      priority: 'High',
      confidence: '0.93% confidence',
      status: 'Pending'
    },
    {
      id: 2,
      title: 'Maintenance',
      subtitle: 'Maintenance required',
      affectedTrains: ['E654', 'F987'],
      solution: 'Schedule maintenance during night',
      priority: 'High',
      confidence: '0.7% confidence',
      status: 'Accepted'
    },
    {
      id: 3,
      title: 'Reroute',
      subtitle: 'Delay in Express Train',
      affectedTrains: ['B456'],
      solution: 'Reroute through alternative track',
      priority: 'Low',
      confidence: '0.88% confidence',
      status: 'Pending'
    },
    {
      id: 4,
      title: 'Speed Adjustment',
      subtitle: 'Track congestion detected',
      affectedTrains: ['D321', 'G555'],
      solution: 'Reduce speed on section 4-7',
      priority: 'Medium',
      confidence: '0.85% confidence',
      status: 'Rejected'
    }
  ];

  // Filter recommendations based on selected filters
  const filteredRecommendations = useMemo(() => {
    return recommendations.filter(rec => {
      const priorityMatch = priorityFilter === 'All Priorities' || rec.priority === priorityFilter;
      const statusMatch = statusFilter === 'All Statuses' || rec.status === statusFilter;
      return priorityMatch && statusMatch;
    });
  }, [priorityFilter, statusFilter]);

  const systemAnalysis = {
    activeConflicts: 7,
    resolvedToday: 23,
    avgResolution: '4.2m',
    aiAccuracy: '94%'
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High':
        return 'text-red-600';
      case 'Medium':
        return 'text-yellow-600';
      case 'Low':
        return 'text-green-600';
      default:
        return 'text-blue-600';
    }
  };

  const getPriorityIcon = (priority) => {
    return priority === 'High' ? 
      <AlertTriangle className="w-4 h-4 text-red-600" /> : 
      <Clock className="w-4 h-4 text-yellow-600" />;
  };

  const handleApplyFilters = () => {
    // Filters are already applied via useMemo, but you can add additional logic here if needed
    console.log('Filters applied:', { priorityFilter, statusFilter });
  };

  const toggleImpactAnalysis = (recId) => {
    setOpenImpactAnalysis(prev => ({
      ...prev,
      [recId]: !prev[recId]
    }));
  };

  const getImpactAnalysisData = (recId) => {
    // Mock data for impact analysis
    const impactData = {
      1: {
        type: 'Reschedule',
        confidence: '0.93%',
        affectedTrains: ['A123', 'C789'],
        detailedAnalysis: 'Schedule optimization shows minimal passenger impact with 2-minute delay adjustment'
      },
      2: {
        type: 'Maintenance',
        confidence: '0.7%',
        affectedTrains: ['E654', 'F987'],
        detailedAnalysis: 'Predictive maintenance indicates brake system requires immediate attention'
      },
      3: {
        type: 'Delay',
        confidence: '0.88%',
        affectedTrains: ['B456'],
        detailedAnalysis: 'Weather conditions causing 15-minute delay, alternative routing available'
      },
      4: {
        type: 'Speed Adjustment',
        confidence: '0.85%',
        affectedTrains: ['D321', 'G555'],
        detailedAnalysis: 'Track congestion requires 20% speed reduction for safety compliance'
      }
    };
    return impactData[recId] || { type: 'Unknown', confidence: '0%', affectedTrains: [], detailedAnalysis: 'No data available' };
  };

  return (
    <div className="bg-gradient-to-br from-slate-50 to-blue-50 text-slate-800 min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-soft border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-medium">
                <Train className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-800">AI Recommendations</h1>
                <p className="text-sm text-slate-500">Intelligent conflict resolution system</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex gap-8">
          {/* Main Content */}
          <div className="flex-1">
            {/* Page Header */}
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-slate-800 mb-2">AI Recommendations & Conflict Resolution</h2>
              <p className="text-slate-600 mb-4">AI-powered analysis and strategic recommendations for railway traffic management</p>
              <div className="bg-white rounded-lg px-4 py-3 shadow-soft border border-slate-200">
                <span className="text-slate-600 text-sm font-medium">
                  Showing {filteredRecommendations.length} of {recommendations.length} recommendations
                </span>
              </div>
            </div>

            {/* Recommendations List */}
            <div className="space-y-6">
              {filteredRecommendations.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-xl p-8 text-center shadow-soft">
                  <p className="text-slate-600">No recommendations match the selected filters.</p>
                </div>
              ) : (
                filteredRecommendations.map((rec, index) => (
                  <div key={rec.id} className="bg-white border border-slate-200 rounded-xl p-6 shadow-soft hover:shadow-medium transition-all duration-200">
                    <div className="flex items-start justify-between mb-4 flex-wrap">
                      <div className="flex items-center space-x-3 min-w-0 flex-1">
                        {getPriorityIcon(rec.priority)}
                        <div className="min-w-0">
                          <h3 className="text-slate-800 font-bold text-lg">{rec.title}</h3>
                          <p className="text-red-600 text-sm font-medium">{rec.subtitle}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 flex-shrink-0">
                        <span className={`text-sm px-3 py-1 rounded-full font-medium ${
                          rec.priority === 'High' ? 'bg-red-100 text-red-700' :
                          rec.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-green-100 text-green-700'
                        }`}>{rec.priority}</span>
                        <span className="text-slate-600 text-xs">{rec.confidence}</span>
                        <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                          rec.status === 'Accepted' ? 'bg-green-100 text-green-700' :
                          rec.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {rec.status}
                        </span>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="mb-2">
                        <span className="text-slate-600 text-sm font-semibold">Affected Trains</span>
                      </div>
                      <div className="flex space-x-2 flex-wrap">
                        {rec.affectedTrains.map((train, idx) => (
                          <span key={idx} className="text-blue-600 bg-blue-100 px-3 py-1 rounded-md text-sm font-medium">
                            {train}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mb-6">
                      <div className="mb-2">
                        <span className="text-slate-600 text-sm font-semibold">Recommended Solution</span>
                      </div>
                      <p className="text-slate-800 break-words">{rec.solution}</p>
                    </div>

                    <div className="flex space-x-4 flex-wrap gap-2">
                      <button 
                        onClick={() => toggleImpactAnalysis(rec.id)}
                        className={`flex-1 min-w-32 py-2 px-4 rounded-lg transition-all duration-200 font-medium ${
                          openImpactAnalysis[rec.id] 
                            ? 'bg-blue-600 text-white shadow-medium' 
                            : 'bg-slate-100 border border-slate-300 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        View Impact Analysis
                      </button>
                      <button className="flex-1 min-w-20 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors font-medium">
                        Accept
                      </button>
                      <button className="px-6 min-w-16 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition-colors font-medium">
                        Reject
                      </button>
                    </div>

                    {/* Impact Analysis Dropdown */}
                    {openImpactAnalysis[rec.id] && (
                      <div className="mt-4 bg-slate-50 border border-slate-200 rounded-xl p-6">
                        <div className="flex justify-between items-center mb-6">
                          <h4 className="text-slate-800 font-bold text-lg">Impact Analysis</h4>
                          <button 
                            onClick={() => toggleImpactAnalysis(rec.id)}
                            className="text-slate-600 hover:text-slate-800 text-xl font-bold"
                          >
                            ×
                          </button>
                        </div>
                        
                        <div className="space-y-6">
                          <div>
                            <h5 className="text-slate-800 font-semibold mb-3">Recommendation Overview</h5>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="bg-white p-4 rounded-lg border border-slate-200">
                                <span className="text-slate-600 text-sm font-medium">Type</span>
                                <div className="text-slate-800 font-semibold mt-1">{getImpactAnalysisData(rec.id).type}</div>
                              </div>
                              <div className="bg-white p-4 rounded-lg border border-slate-200">
                                <span className="text-slate-600 text-sm font-medium">Confidence</span>
                                <div className="text-slate-800 font-semibold mt-1">{getImpactAnalysisData(rec.id).confidence}</div>
                              </div>
                            </div>
                          </div>

                          <div className="bg-white p-4 rounded-lg border border-slate-200">
                            <span className="text-slate-600 text-sm font-semibold">Affected Trains</span>
                            <div className="text-slate-800 mt-1 font-medium">
                              {getImpactAnalysisData(rec.id).affectedTrains.join(', ')}
                            </div>
                          </div>

                          <div>
                            <h5 className="text-slate-800 font-semibold mb-3">Detailed Impact Analysis</h5>
                            <div className="bg-white p-4 rounded-lg border border-slate-200">
                              <p className="text-slate-700">
                                {getImpactAnalysisData(rec.id).detailedAnalysis}
                              </p>
                            </div>
                          </div>

                          <div className="flex space-x-4 pt-2">
                            <button 
                              onClick={() => toggleImpactAnalysis(rec.id)}
                              className="bg-slate-200 text-slate-700 py-2 px-4 rounded-lg hover:bg-slate-300 transition-colors font-medium"
                            >
                              Close
                            </button>
                            <button className="bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors font-medium">
                              Accept Recommendation
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                </div>
              ))
            )}
          </div>
        </div>

          {/* Right Sidebar */}
          <div className="w-80 space-y-6">
            {/* System Analysis */}
            <div className="bg-white rounded-xl p-6 shadow-soft border border-slate-200">
              <h3 className="text-slate-800 font-bold mb-6 text-lg">System Analysis</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-slate-50 rounded-lg">
                  <div className="text-3xl font-bold text-blue-600 mb-1">{systemAnalysis.activeConflicts}</div>
                  <div className="text-slate-600 text-xs font-medium">Active Conflicts</div>
                </div>
                <div className="text-center p-4 bg-slate-50 rounded-lg">
                  <div className="text-3xl font-bold text-green-600 mb-1">{systemAnalysis.resolvedToday}</div>
                  <div className="text-slate-600 text-xs font-medium">Resolved Today</div>
                </div>
                <div className="text-center p-4 bg-slate-50 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600 mb-1">{systemAnalysis.avgResolution}</div>
                  <div className="text-slate-600 text-xs font-medium">Avg Resolution</div>
                </div>
                <div className="text-center p-4 bg-slate-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600 mb-1">{systemAnalysis.aiAccuracy}</div>
                  <div className="text-slate-600 text-xs font-medium">AI Accuracy</div>
                </div>
              </div>
            </div>

            {/* Filter Options */}
            <div className="bg-white rounded-xl p-6 shadow-soft border border-slate-200">
              <h3 className="text-slate-800 font-bold mb-4 flex items-center">
                <Filter className="w-5 h-5 mr-2 text-blue-600" />
                Filter Options
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="text-slate-600 text-sm mb-2 block font-medium">Priority Level</label>
                  <div className="relative">
                    <select 
                      value={priorityFilter}
                      onChange={(e) => setPriorityFilter(e.target.value)}
                      className="w-full bg-white border border-slate-300 text-slate-800 p-3 rounded-lg appearance-none cursor-pointer focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    >
                      <option value="All Priorities">All Priorities</option>
                      <option value="High">High Priority</option>
                      <option value="Medium">Medium Priority</option>
                      <option value="Low">Low Priority</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-3 w-5 h-5 text-slate-600 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="text-slate-600 text-sm mb-2 block font-medium">Status</label>
                  <div className="relative">
                    <select 
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="w-full bg-white border border-slate-300 text-slate-800 p-3 rounded-lg appearance-none cursor-pointer focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    >
                      <option value="All Statuses">All Statuses</option>
                      <option value="Pending">Pending</option>
                      <option value="Accepted">Accepted</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-3 w-5 h-5 text-slate-600 pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIRecommendationsDashboard;