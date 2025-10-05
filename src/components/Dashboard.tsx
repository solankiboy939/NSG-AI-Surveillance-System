import { useState, useEffect } from 'react';
import { Camera, Circle, AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { mockCameras, mockThreats, mockAlerts } from '../services/mockData';
import type { CameraSource, ThreatDetection, AlertLog } from '../types/surveillance';

export default function Dashboard() {
  const [cameras, setCameras] = useState<CameraSource[]>(mockCameras);
  const [recentThreats, setRecentThreats] = useState<ThreatDetection[]>(mockThreats.slice(0, 4));
  const [activeAlerts, setActiveAlerts] = useState<AlertLog[]>(mockAlerts);
  const [selectedCamera, setSelectedCamera] = useState<CameraSource>(mockCameras[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCameras([...mockCameras]);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const onlineCameras = cameras.filter(c => c.status === 'online').length;
  const pendingThreats = recentThreats.filter(t => t.status === 'pending').length;

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-red-400 bg-red-500/10';
      case 'high': return 'text-orange-400 bg-orange-500/10';
      case 'medium': return 'text-yellow-400 bg-yellow-500/10';
      default: return 'text-blue-400 bg-blue-500/10';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online': return <Circle className="w-2 h-2 fill-green-500 text-green-500" />;
      case 'offline': return <Circle className="w-2 h-2 fill-red-500 text-red-500" />;
      default: return <Circle className="w-2 h-2 fill-yellow-500 text-yellow-500" />;
    }
  };

  const getTimeAgo = (dateString: string) => {
    const seconds = Math.floor((new Date().getTime() - new Date(dateString).getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white">Live Surveillance Monitor</h2>
          <p className="text-slate-400 mt-1">Real-time multi-camera threat detection system</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-lg">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-green-400 font-medium">System Active</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm">Active Cameras</span>
            <Camera className="w-5 h-5 text-blue-400" />
          </div>
          <div className="text-3xl font-bold text-white">{onlineCameras}/{cameras.length}</div>
          <div className="text-xs text-slate-500 mt-1">Operating normally</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm">Pending Threats</span>
            <AlertCircle className="w-5 h-5 text-red-400" />
          </div>
          <div className="text-3xl font-bold text-white">{pendingThreats}</div>
          <div className="text-xs text-red-400 mt-1">Requires attention</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm">Resolved Today</span>
            <CheckCircle2 className="w-5 h-5 text-green-400" />
          </div>
          <div className="text-3xl font-bold text-white">23</div>
          <div className="text-xs text-green-400 mt-1">All clear</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm">Avg Response</span>
            <Clock className="w-5 h-5 text-cyan-400" />
          </div>
          <div className="text-3xl font-bold text-white">1.8s</div>
          <div className="text-xs text-slate-500 mt-1">Detection to alert</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <h3 className="font-semibold text-white">{selectedCamera.name}</h3>
                <span className="text-xs text-slate-400">{selectedCamera.location}</span>
              </div>
              <div className="flex items-center gap-2">
                {getStatusIcon(selectedCamera.status)}
                <span className="text-sm text-slate-400">{selectedCamera.resolution}</span>
              </div>
            </div>
            <div className="aspect-video bg-slate-950 relative">
              <img
                src="https://images.pexels.com/photos/2449600/pexels-photo-2449600.jpeg"
                alt="Live Feed"
                className="w-full h-full object-cover opacity-70"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <Camera className="w-16 h-16 text-slate-600 mx-auto mb-2" />
                  <p className="text-slate-500">Live Feed Simulation</p>
                  <p className="text-xs text-slate-600 mt-1">AI models analyzing in real-time</p>
                </div>
              </div>
              <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-sm px-3 py-2 rounded-lg border border-slate-700">
                <div className="text-xs text-slate-300">FPS: 30 | Bitrate: 5Mbps</div>
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-black/80 backdrop-blur-sm px-4 py-3 rounded-lg border border-slate-700">
                  <div className="text-xs text-green-400 mb-1">AI Detection Status: Active</div>
                  <div className="flex gap-2 text-xs text-slate-400">
                    <span>YOLOv8: ✓</span>
                    <span>FaceNet: ✓</span>
                    <span>Activity: ✓</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <h3 className="font-semibold text-white mb-3">Camera Grid</h3>
            <div className="grid grid-cols-3 gap-3">
              {cameras.slice(0, 6).map((camera) => (
                <button
                  key={camera.id}
                  onClick={() => setSelectedCamera(camera)}
                  className={`relative aspect-video rounded-lg overflow-hidden border-2 transition-all ${
                    selectedCamera.id === camera.id
                      ? 'border-blue-500 ring-2 ring-blue-500/20'
                      : 'border-slate-700 hover:border-slate-600'
                  }`}
                >
                  <img
                    src="https://images.pexels.com/photos/2449600/pexels-photo-2449600.jpeg"
                    alt={camera.name}
                    className="w-full h-full object-cover opacity-40"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-2 left-2 right-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-white font-medium truncate">{camera.name}</span>
                      {getStatusIcon(camera.status)}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-400" />
              Active Alerts
            </h3>
            <div className="space-y-2">
              {activeAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-3 rounded-lg border ${getSeverityColor(alert.severity)} border-current/20`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <span className="font-semibold text-xs uppercase">{alert.alert_type}</span>
                    <span className="text-xs opacity-70">{getTimeAgo(alert.created_at)}</span>
                  </div>
                  <p className="text-xs opacity-90">{alert.message}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <h3 className="font-semibold text-white mb-3">Recent Detections</h3>
            <div className="space-y-3">
              {recentThreats.map((threat) => (
                <div key={threat.id} className="p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded bg-slate-950 flex-shrink-0 overflow-hidden">
                      {threat.snapshot_url && (
                        <img src={threat.snapshot_url} alt="" className="w-full h-full object-cover" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-semibold text-white">{threat.object_class}</span>
                        <span className={`text-xs px-2 py-0.5 rounded ${getSeverityColor(threat.severity)}`}>
                          {Math.round(threat.confidence_score * 100)}%
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 truncate">{threat.camera_name}</p>
                      <p className="text-xs text-slate-500 mt-1">{getTimeAgo(threat.detected_at)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
