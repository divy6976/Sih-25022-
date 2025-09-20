import React, { useState } from 'react';
import { Train } from 'lucide-react';

const trainData = [
  {
    id: 'HP-731',
    type: 'High-Priority',
    filterKey: 'showHighPriority',
    colorClasses: {
      bg: 'bg-green-400',
      border: 'border-green-400',
      text: 'text-green-400',
    },
    pathStyle: {
      // Grouping the lines to apply hover effects to both simultaneously
      container: { left: '5%', top: '12%', width: '16rem', height: '6rem' },
      actual: { position: 'absolute', top: '50%', transform: 'rotate(12deg)' },
      planned: { position: 'absolute', top: '0%', transform: 'rotate(12deg)' }
    },
    tooltip: {
      data: {
        speed: '120 KM/H',
        eta: '10:28',
        status: 'On Time'
      },
      position: { left: '15%', top: '0%' }
    }
  },
  {
    id: 'TR-2042',
    type: 'Freight',
    filterKey: 'showFreightTrains',
    colorClasses: {
      bg: 'bg-cyan-400',
      border: 'border-cyan-400',
      text: 'text-cyan-400',
    },
    pathStyle: {
      container: { left: '35%', top: '58%', width: '18rem', height: '6rem' },
      actual: { position: 'absolute', top: '50%', transform: 'rotate(6deg)' },
      planned: { position: 'absolute', top: '0%', transform: 'rotate(6deg)' }
    },
    tooltip: {
      data: {
        speed: '78 KM/H',
        eta: '11:08',
        status: '+6M DELAYED'
      },
      position: { left: '48%', top: '45%' }
    }
  },
  {
    id: 'DL-994',
    type: 'Delayed',
    filterKey: 'showDelayed',
    colorClasses: {
      bg: 'bg-yellow-400',
      border: 'border-yellow-400',
      text: 'text-yellow-400',
    },
    pathStyle: {
      container: { right: '5%', top: '22%', width: '20rem', height: '6rem' },
      actual: { position: 'absolute', top: '50%', transform: 'rotate(-12deg)', transformOrigin: 'right' },
      planned: { position: 'absolute', top: '0%', transform: 'rotate(-12deg)', transformOrigin: 'right' }
    },
    tooltip: {
      data: {
        speed: '95 KM/H',
        eta: '10:45',
        status: '+15M DELAYED'
      },
      position: { right: '20%', top: '8%' }
    },
  }
];

const conflictPoints = [
    { id: 'c1', filterKey: 'showDelayed', style: { left: '80%', top: '70%' }},
    { id: 'c2', filterKey: 'showFreightTrains', style: { left: '55%', top: '78%' }}
];

export default function TimeDistanceGraph() {
  const [filters, setFilters] = useState({
    showFreightTrains: true,
    showHighPriority: true,
    showDelayed: true
  });

  const [tooltip, setTooltip] = useState({
    visible: false,
    data: {},
    position: {}
  });

  const toggleFilter = (filterName) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: !prev[filterName]
    }));
  };

  const handleShowTooltip = (train) => {
    setTooltip({
        visible: true,
        id: train.id,
        data: train.tooltip.data,
        position: train.tooltip.position,
        color: train.colorClasses.text
    });
  };

  const handleHideTooltip = () => {
    setTooltip({ visible: false, data: {}, position: {} });
  };

  return (
    <div className="bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 text-slate-800 dark:text-slate-200 min-h-screen transition-all duration-300">
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 shadow-soft border-b border-slate-200 dark:border-slate-700 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-medium">
                <Train className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-200">Time Distance Graph</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">Train movement visualization and analysis</p>
              </div>
            </div>
          </div>
        </div>
      </header>
      
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-200 mb-2">Time Distance Graph</h2>
          <p className="text-slate-600 dark:text-slate-400">Visual representation of train movements and conflicts</p>
        </div>

        {/* Main Content Area */}
        <div className="flex gap-6 flex-1">
          {/* Sidebar */}
          <div className="w-64 space-y-6">
            {/* Filters */}
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-soft border border-slate-200 dark:border-slate-700">
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-4">Filters</h3>
              <div className="space-y-4">
                <label className="flex items-center gap-3 cursor-pointer text-sm">
                  <input
                    type="checkbox"
                    checked={filters.showFreightTrains}
                    onChange={() => toggleFilter('showFreightTrains')}
                    className="w-4 h-4 text-blue-600 bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600 rounded focus:ring-blue-500 focus:ring-2"
                  />
                  <span className="text-slate-700 dark:text-slate-300 font-medium">Show Freight Trains</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer text-sm">
                  <input
                    type="checkbox"
                    checked={filters.showHighPriority}
                    onChange={() => toggleFilter('showHighPriority')}
                    className="w-4 h-4 text-blue-600 bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600 rounded focus:ring-blue-500 focus:ring-2"
                  />
                  <span className="text-slate-700 dark:text-slate-300 font-medium">Show High-Priority</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer text-sm">
                  <input
                    type="checkbox"
                    checked={filters.showDelayed}
                    onChange={() => toggleFilter('showDelayed')}
                    className="w-4 h-4 text-blue-600 bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600 rounded focus:ring-blue-500 focus:ring-2"
                  />
                  <span className="text-slate-700 dark:text-slate-300 font-medium">Show Delayed</span>
                </label>
              </div>
            </div>

            {/* Legend */}
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-soft border border-slate-200 dark:border-slate-700">
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-4">Legend</h3>
              <div className="space-y-3">
                 <div className="flex items-center gap-3">
                   <div className="w-4 h-0.5 bg-slate-400 dark:bg-slate-500 border-t-2 border-dashed"></div>
                   <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">Planned Path</span>
                 </div>
                 <div className="flex items-center gap-3">
                   <div className="w-4 h-0.5 bg-slate-600 dark:bg-slate-400"></div>
                   <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">Actual Path</span>
                 </div>
                 <div className="flex items-center gap-3">
                   <div className="w-4 h-0.5 bg-blue-500"></div>
                   <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">Freight</span>
                 </div>
                 <div className="flex items-center gap-3">
                   <div className="w-4 h-0.5 bg-green-500"></div>
                   <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">High Priority</span>
                 </div>
                 <div className="flex items-center gap-3">
                   <div className="w-4 h-0.5 bg-yellow-500"></div>
                   <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">Delayed</span>
                 </div>
                 <div className="flex items-center gap-3">
                   <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                   <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">Conflict Point</span>
                 </div>
              </div>
            </div>
          </div>

          {/* Main Graph Area */}
          <div className="flex-1 flex flex-col">
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 relative overflow-hidden flex-1 shadow-soft border border-slate-200 dark:border-slate-700">
              {/* Y-Axis labels */}
              <div className="absolute left-6 top-8 text-slate-800 dark:text-slate-200 font-semibold text-lg">Station A</div>
              <div className="absolute left-6 bottom-8 text-slate-800 dark:text-slate-200 font-semibold text-lg">Station Z</div>
              <div className="absolute left-12 h-full flex flex-col justify-around text-xs text-slate-600 dark:text-slate-400 font-medium py-10">
                {[...Array(7)].map((_, i) => <span key={i}>{(i + 1) * 10} KM</span>)}
              </div>

              {/* X-Axis labels */}
               <div className="absolute bottom-2 left-20 right-6 flex justify-between text-xs text-slate-600 dark:text-slate-400 font-medium">
                  {['10:00', '10:10', '10:20', '10:30', '10:40', '10:50', '11:00', '11:10', '11:20', '11:30', '11:40', '11:50'].map(time => <span key={time}>{time}</span>)}
              </div>

              {/* Graph Content Area */}
              <div className="ml-20 mt-8 mb-8 mr-6 h-full relative">
                 {/* Grid lines */}
                <div className="absolute inset-0 border-l border-b border-slate-300 dark:border-slate-600">
                  {[...Array(7)].map((_, i) => (
                    <div key={`h-${i}`} className="absolute w-full border-t border-slate-200 dark:border-slate-700 opacity-50" style={{ top: `${(i + 1) * 12.5}%` }} />
                  ))}
                  {[...Array(11)].map((_, i) => (
                    <div key={`v-${i}`} className="absolute h-full border-l border-slate-200 dark:border-slate-700 opacity-50" style={{ left: `${(i + 1) * (100 / 12)}%` }} />
                  ))}
                </div>

                {/* Train Lines - Rendered from data */}
                {trainData.filter(train => filters[train.filterKey]).map(train => (
                  <div
                    key={train.id}
                    className="absolute cursor-pointer"
                    style={train.pathStyle.container}
                    onMouseEnter={() => handleShowTooltip(train)}
                    onMouseLeave={handleHideTooltip}
                  >
                      {/* Planned Path (Dashed) */}
                      <div className={`absolute w-full h-0.5 ${train.colorClasses.bg} border-t-2 ${train.colorClasses.border} border-dashed`} style={train.pathStyle.planned}></div>
                      {/* Actual Path (Solid) */}
                      <div className={`absolute w-full h-0.5 ${train.colorClasses.bg}`} style={train.pathStyle.actual}></div>
                  </div>
                ))}
                
                {/* Conflict Points */}
                {conflictPoints.filter(p => filters[p.filterKey]).map(point => (
                  <div key={point.id} className="absolute w-3 h-3 bg-red-500 rounded-full shadow-lg" style={point.style}></div>
                ))}

                {/* Dynamic Train Info Tooltip */}
                {tooltip.visible && (
                  <div className="absolute bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4 text-sm shadow-large z-10"
                       style={tooltip.position}>
                    <div className={`font-semibold text-slate-800 dark:text-slate-200 mb-2`}>{tooltip.id}</div>
                    <div className="text-slate-600 dark:text-slate-400 mb-1">Speed: {tooltip.data.speed}</div>
                    <div className="text-slate-600 dark:text-slate-400 mb-1">ETA: {tooltip.data.eta}</div>
                    <div className="text-slate-600 dark:text-slate-400">Status: <span className={tooltip.data.status.includes('DELAYED') ? 'text-yellow-600 dark:text-yellow-400' : 'text-green-600 dark:text-green-400'}>{tooltip.data.status}</span></div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

