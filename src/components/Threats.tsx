import { useState } from 'react';
import { Search, Filter, CheckCircle, XCircle, AlertTriangle, Eye } from 'lucide-react';
import { mockThreats } from '../services/mockData';
import type { ThreatDetection } from '../types/surveillance';

export default function Threats() {
  const [threats, setThreats] = useState<ThreatDetection[]>(mockThreats);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [selectedThreat, setSelectedThreat] = useState<ThreatDetection | null>(null);

  const filteredThreats = threats.filter(threat => {
    const matchesSearch = threat.object_class.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          threat.camera_name?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || threat.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const handleAcknowledge = (threatId: string) => {
    setThreats(threats.map(t =>
      t.id === threatId
        ? { ...t, status: 'acknowledged', acknowledged_at: new Date().toISOString(), acknowledged_by: 'Current User' }
        : t
    ));
  };

  const handleResolve = (threatId: string) => {
    setThreats(threats.map(t =>
      t.id === threatId ? { ...t, status: 'resolved' } : t
    ));
  };

  const handleFalsePositive = (threatId: string) => {
    setThreats(threats.map(t =>
      t.id === threatId ? { ...t, status: 'false_positive' } : t
    ));
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-500/10 border-red-500/30 text-red-400';
      case 'high': return 'bg-orange-500/10 border-orange-500/30 text-orange-400';
      case 'medium': return 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400';
      default: return 'bg-blue-500/10 border-blue-500/30 text-blue-400';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <span className="px-2 py-1 text-xs rounded bg-red-500/10 text-red-400 border border-red-500/30">Pending</span>;
      case 'acknowledged':
        return <span className="px-2 py-1 text-xs rounded bg-yellow-500/10 text-yellow-400 border border-yellow-500/30">Acknowledged</span>;
      case 'resolved':
        return <span className="px-2 py-1 text-xs rounded bg-green-500/10 text-green-400 border border-green-500/30">Resolved</span>;
      case 'false_positive':
        return <span className="px-2 py-1 text-xs rounded bg-slate-500/10 text-slate-400 border border-slate-500/30">False Positive</span>;
      default:
        return null;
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
      <div>
        <h2 className="text-3xl font-bold text-white">Threat Detection Center</h2>
        <p className="text-slate-400 mt-1">Monitor and manage all detected threats across surveillance network</p>
      </div>

      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search threats by type, camera, or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-slate-800 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>
        <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-lg px-4">
          <Filter className="w-5 h-5 text-slate-400" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-transparent text-white outline-none cursor-pointer"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="acknowledged">Acknowledged</option>
            <option value="resolved">Resolved</option>
            <option value="false_positive">False Positive</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-2xl font-bold text-white">{threats.filter(t => t.status === 'pending').length}</div>
          <div className="text-sm text-slate-400">Pending Review</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-2xl font-bold text-white">{threats.filter(t => t.severity === 'critical').length}</div>
          <div className="text-sm text-slate-400">Critical Threats</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-2xl font-bold text-white">{threats.filter(t => t.status === 'resolved').length}</div>
          <div className="text-sm text-slate-400">Resolved Today</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-2xl font-bold text-white">{Math.round(threats.reduce((acc, t) => acc + t.confidence_score, 0) / threats.length * 100)}%</div>
          <div className="text-sm text-slate-400">Avg Confidence</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2">
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
            <div className="p-4 border-b border-slate-800">
              <h3 className="font-semibold text-white">All Detections ({filteredThreats.length})</h3>
            </div>
            <div className="divide-y divide-slate-800 max-h-[600px] overflow-y-auto">
              {filteredThreats.map((threat) => (
                <div
                  key={threat.id}
                  className="p-4 hover:bg-slate-800/50 transition-colors cursor-pointer"
                  onClick={() => setSelectedThreat(threat)}
                >
                  <div className="flex gap-4">
                    <div className="w-24 h-24 rounded-lg bg-slate-950 flex-shrink-0 overflow-hidden">
                      {threat.snapshot_url && (
                        <img src={threat.snapshot_url} alt="" className="w-full h-full object-cover" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-semibold text-white text-lg">{threat.object_class}</h4>
                          <p className="text-sm text-slate-400">{threat.camera_name} • {threat.detection_type.replace('_', ' ')}</p>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          {getStatusBadge(threat.status)}
                          <span className={`px-2 py-1 text-xs rounded border ${getSeverityColor(threat.severity)}`}>
                            {threat.severity.toUpperCase()}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-slate-400">Confidence: <span className="text-white font-semibold">{Math.round(threat.confidence_score * 100)}%</span></span>
                        <span className="text-slate-400">Detected: <span className="text-white">{getTimeAgo(threat.detected_at)}</span></span>
                        {threat.acknowledged_by && (
                          <span className="text-slate-400">By: <span className="text-white">{threat.acknowledged_by}</span></span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          {selectedThreat ? (
            <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden sticky top-6">
              <div className="p-4 border-b border-slate-800">
                <h3 className="font-semibold text-white">Threat Details</h3>
              </div>
              <div className="p-4 space-y-4">
                <div className="aspect-square rounded-lg bg-slate-950 overflow-hidden">
                  {selectedThreat.snapshot_url && (
                    <img src={selectedThreat.snapshot_url} alt="" className="w-full h-full object-cover" />
                  )}
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-slate-400">Object Type</label>
                    <div className="text-white font-semibold">{selectedThreat.object_class}</div>
                  </div>

                  <div>
                    <label className="text-xs text-slate-400">Detection Type</label>
                    <div className="text-white">{selectedThreat.detection_type.replace('_', ' ')}</div>
                  </div>

                  <div>
                    <label className="text-xs text-slate-400">Camera Source</label>
                    <div className="text-white">{selectedThreat.camera_name}</div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-slate-400">Confidence</label>
                      <div className="text-white font-semibold">{Math.round(selectedThreat.confidence_score * 100)}%</div>
                    </div>
                    <div>
                      <label className="text-xs text-slate-400">Severity</label>
                      <div className={`inline-block px-2 py-1 text-xs rounded border ${getSeverityColor(selectedThreat.severity)}`}>
                        {selectedThreat.severity.toUpperCase()}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-slate-400">Status</label>
                    <div>{getStatusBadge(selectedThreat.status)}</div>
                  </div>

                  <div>
                    <label className="text-xs text-slate-400">Detected At</label>
                    <div className="text-white text-sm">{new Date(selectedThreat.detected_at).toLocaleString()}</div>
                  </div>
                </div>

                {selectedThreat.status === 'pending' && (
                  <div className="space-y-2 pt-4 border-t border-slate-800">
                    <button
                      onClick={() => handleAcknowledge(selectedThreat.id)}
                      className="w-full py-2 px-4 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2"
                    >
                      <AlertTriangle className="w-4 h-4" />
                      Acknowledge
                    </button>
                    <button
                      onClick={() => handleResolve(selectedThreat.id)}
                      className="w-full py-2 px-4 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Resolve
                    </button>
                    <button
                      onClick={() => handleFalsePositive(selectedThreat.id)}
                      className="w-full py-2 px-4 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors flex items-center justify-center gap-2"
                    >
                      <XCircle className="w-4 h-4" />
                      Mark False Positive
                    </button>
                  </div>
                )}

                {selectedThreat.status === 'acknowledged' && (
                  <div className="space-y-2 pt-4 border-t border-slate-800">
                    <button
                      onClick={() => handleResolve(selectedThreat.id)}
                      className="w-full py-2 px-4 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Resolve
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 text-center">
              <Eye className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <p className="text-slate-400">Select a threat to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
