import { TrendingUp, TrendingDown, Activity, Shield, AlertTriangle, CheckCircle } from 'lucide-react';
import { mockAnalytics, mockThreats, mockCameras } from '../services/mockData';

export default function Analytics() {
  const analytics = mockAnalytics;

  const detectionsByType = [
    { type: 'Weapons', count: analytics.weapons_detected, color: 'bg-red-500', percentage: (analytics.weapons_detected / analytics.total_detections * 100).toFixed(1) },
    { type: 'Suspicious Activity', count: analytics.suspicious_activities, color: 'bg-orange-500', percentage: (analytics.suspicious_activities / analytics.total_detections * 100).toFixed(1) },
    { type: 'Facial Matches', count: analytics.facial_matches, color: 'bg-purple-500', percentage: (analytics.facial_matches / analytics.total_detections * 100).toFixed(1) },
    { type: 'False Positives', count: analytics.false_positives, color: 'bg-slate-500', percentage: (analytics.false_positives / analytics.total_detections * 100).toFixed(1) },
  ];

  const hourlyActivity = [
    { hour: '00:00', detections: 3 },
    { hour: '04:00', detections: 1 },
    { hour: '08:00', detections: 8 },
    { hour: '12:00', detections: 15 },
    { hour: '16:00', detections: 12 },
    { hour: '20:00', detections: 8 },
  ];

  const cameraPerformance = mockCameras.map(camera => ({
    name: camera.name,
    detections: Math.floor(Math.random() * 15) + 5,
    uptime: Math.floor(Math.random() * 10) + 90,
  })).slice(0, 5);

  const maxDetections = Math.max(...hourlyActivity.map(h => h.detections));

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-white">Analytics & Reports</h2>
        <p className="text-slate-400 mt-1">System performance metrics and detection statistics</p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
              <Activity className="w-5 h-5 text-blue-400" />
            </div>
            <div className="flex items-center gap-1 text-green-400 text-sm">
              <TrendingUp className="w-4 h-4" />
              <span>+12%</span>
            </div>
          </div>
          <div className="text-3xl font-bold text-white mb-1">{analytics.total_detections}</div>
          <div className="text-sm text-slate-400">Total Detections</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-red-500/10 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red-400" />
            </div>
            <div className="flex items-center gap-1 text-red-400 text-sm">
              <TrendingUp className="w-4 h-4" />
              <span>+5%</span>
            </div>
          </div>
          <div className="text-3xl font-bold text-white mb-1">{analytics.weapons_detected}</div>
          <div className="text-sm text-slate-400">Weapons Detected</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-400" />
            </div>
            <div className="flex items-center gap-1 text-green-400 text-sm">
              <TrendingDown className="w-4 h-4" />
              <span>-3%</span>
            </div>
          </div>
          <div className="text-3xl font-bold text-white mb-1">{analytics.false_positives}</div>
          <div className="text-sm text-slate-400">False Positives</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-cyan-500/10 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-cyan-400" />
            </div>
            <div className="flex items-center gap-1 text-green-400 text-sm">
              <TrendingDown className="w-4 h-4" />
              <span>-0.2s</span>
            </div>
          </div>
          <div className="text-3xl font-bold text-white mb-1">{analytics.average_response_time}s</div>
          <div className="text-sm text-slate-400">Avg Response Time</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Detection Activity (24 Hours)</h3>
          <div className="space-y-4">
            {hourlyActivity.map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">{item.hour}</span>
                  <span className="text-white font-semibold">{item.detections} detections</span>
                </div>
                <div className="h-8 bg-slate-800 rounded-lg overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg transition-all duration-500"
                    style={{ width: `${(item.detections / maxDetections) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Detection Breakdown</h3>
          <div className="space-y-4">
            {detectionsByType.map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">{item.type}</span>
                  <span className="text-sm text-white font-semibold">{item.count}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.color} rounded-full transition-all duration-500`}
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-500 w-12 text-right">{item.percentage}%</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-slate-800">
            <div className="text-sm text-slate-400 mb-2">Accuracy Rate</div>
            <div className="text-2xl font-bold text-white mb-2">
              {((analytics.total_detections - analytics.false_positives) / analytics.total_detections * 100).toFixed(1)}%
            </div>
            <div className="text-xs text-green-400">
              {analytics.total_detections - analytics.false_positives} / {analytics.total_detections} detections verified
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Camera Performance</h3>
          <div className="space-y-4">
            {cameraPerformance.map((camera, index) => (
              <div key={index} className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-white font-medium">{camera.name}</span>
                  <span className="text-sm text-slate-400">{camera.detections} detections</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Uptime</span>
                    <span className="text-green-400">{camera.uptime}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-green-500 rounded-full"
                      style={{ width: `${camera.uptime}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6">System Health</h3>
          <div className="space-y-4">
            <div className="p-4 bg-green-500/10 rounded-lg border border-green-500/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-green-400 font-semibold">AI Models</span>
                <CheckCircle className="w-5 h-5 text-green-400" />
              </div>
              <div className="text-sm text-slate-400">All models operational</div>
              <div className="mt-3 space-y-1 text-xs text-slate-500">
                <div>YOLOv8 Weapon Detection: Active</div>
                <div>FaceNet Recognition: Active</div>
                <div>Activity Analysis: Active</div>
              </div>
            </div>

            <div className="p-4 bg-blue-500/10 rounded-lg border border-blue-500/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-blue-400 font-semibold">Network Status</span>
                <Activity className="w-5 h-5 text-blue-400" />
              </div>
              <div className="text-sm text-slate-400">Latency: 12ms</div>
              <div className="mt-3 space-y-1 text-xs text-slate-500">
                <div>Bandwidth: 85 Mbps</div>
                <div>Packet Loss: 0.01%</div>
                <div>Connection: Stable</div>
              </div>
            </div>

            <div className="p-4 bg-purple-500/10 rounded-lg border border-purple-500/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-purple-400 font-semibold">Database</span>
                <Shield className="w-5 h-5 text-purple-400" />
              </div>
              <div className="text-sm text-slate-400">Queries: 450/min</div>
              <div className="mt-3 space-y-1 text-xs text-slate-500">
                <div>Storage: 68% utilized</div>
                <div>Backup: Last 2h ago</div>
                <div>Status: Healthy</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-white">Export Reports</h3>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors text-sm">
              Last 7 Days
            </button>
            <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors text-sm">
              Last 30 Days
            </button>
            <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm">
              Export PDF
            </button>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div className="p-4 bg-slate-800/50 rounded-lg">
            <div className="text-slate-400 mb-1">Total Incidents</div>
            <div className="text-2xl font-bold text-white">47</div>
          </div>
          <div className="p-4 bg-slate-800/50 rounded-lg">
            <div className="text-slate-400 mb-1">Response Rate</div>
            <div className="text-2xl font-bold text-white">98.3%</div>
          </div>
          <div className="p-4 bg-slate-800/50 rounded-lg">
            <div className="text-slate-400 mb-1">System Uptime</div>
            <div className="text-2xl font-bold text-white">99.7%</div>
          </div>
        </div>
      </div>
    </div>
  );
}
