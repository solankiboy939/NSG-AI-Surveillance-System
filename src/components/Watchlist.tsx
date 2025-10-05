import { useState } from 'react';
import { Search, Plus, UserX, MapPin, Clock } from 'lucide-react';
import { mockWatchlist } from '../services/mockData';
import type { WatchlistIndividual } from '../types/surveillance';

export default function Watchlist() {
  const [individuals, setIndividuals] = useState<WatchlistIndividual[]>(mockWatchlist);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPerson, setSelectedPerson] = useState<WatchlistIndividual | null>(null);

  const filteredIndividuals = individuals.filter(person =>
    person.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    person.alias?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    person.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getThreatLevelColor = (level: string) => {
    switch (level) {
      case 'critical': return 'bg-red-500/10 border-red-500/30 text-red-400';
      case 'high': return 'bg-orange-500/10 border-orange-500/30 text-orange-400';
      case 'medium': return 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400';
      default: return 'bg-blue-500/10 border-blue-500/30 text-blue-400';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <span className="px-2 py-1 text-xs rounded bg-red-500/10 text-red-400 border border-red-500/30">Active</span>;
      case 'captured':
        return <span className="px-2 py-1 text-xs rounded bg-green-500/10 text-green-400 border border-green-500/30">Captured</span>;
      case 'cleared':
        return <span className="px-2 py-1 text-xs rounded bg-blue-500/10 text-blue-400 border border-blue-500/30">Cleared</span>;
      case 'inactive':
        return <span className="px-2 py-1 text-xs rounded bg-slate-500/10 text-slate-400 border border-slate-500/30">Inactive</span>;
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
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white">Watchlist Database</h2>
          <p className="text-slate-400 mt-1">Facial recognition targets and persons of interest</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Add Individual
        </button>
      </div>

      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name, alias, or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-slate-800 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-2xl font-bold text-white">{individuals.filter(p => p.status === 'active').length}</div>
          <div className="text-sm text-slate-400">Active Targets</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-2xl font-bold text-white">{individuals.filter(p => p.threat_level === 'critical').length}</div>
          <div className="text-sm text-slate-400">Critical Threats</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-2xl font-bold text-white">{individuals.filter(p => p.status === 'captured').length}</div>
          <div className="text-sm text-slate-400">Captured</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-2xl font-bold text-white">{individuals.filter(p => p.last_seen_at).length}</div>
          <div className="text-sm text-slate-400">Recent Sightings</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2">
          <div className="grid grid-cols-2 gap-4">
            {filteredIndividuals.map((person) => (
              <div
                key={person.id}
                onClick={() => setSelectedPerson(person)}
                className="bg-slate-900 border border-slate-800 rounded-xl p-4 hover:bg-slate-800/50 transition-colors cursor-pointer"
              >
                <div className="flex gap-4">
                  <div className="w-24 h-24 rounded-lg bg-slate-950 flex-shrink-0 overflow-hidden">
                    {person.photo_url ? (
                      <img src={person.photo_url} alt={person.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <UserX className="w-8 h-8 text-slate-600" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-white text-lg">{person.name}</h4>
                        {person.alias && (
                          <p className="text-sm text-slate-400">aka {person.alias}</p>
                        )}
                      </div>
                      {getStatusBadge(person.status)}
                    </div>
                    <div className={`inline-block px-2 py-1 text-xs rounded border ${getThreatLevelColor(person.threat_level)}`}>
                      {person.threat_level.toUpperCase()} THREAT
                    </div>
                    {person.last_seen_at && (
                      <div className="mt-2 text-xs text-slate-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        Last seen {getTimeAgo(person.last_seen_at)}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          {selectedPerson ? (
            <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden sticky top-6">
              <div className="p-4 border-b border-slate-800">
                <h3 className="font-semibold text-white">Individual Profile</h3>
              </div>
              <div className="p-4 space-y-4">
                <div className="aspect-square rounded-lg bg-slate-950 overflow-hidden">
                  {selectedPerson.photo_url ? (
                    <img src={selectedPerson.photo_url} alt={selectedPerson.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <UserX className="w-16 h-16 text-slate-600" />
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-slate-400">Name</label>
                    <div className="text-white font-semibold text-lg">{selectedPerson.name}</div>
                  </div>

                  {selectedPerson.alias && (
                    <div>
                      <label className="text-xs text-slate-400">Alias</label>
                      <div className="text-white">{selectedPerson.alias}</div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-slate-400">Threat Level</label>
                      <div className={`inline-block px-2 py-1 text-xs rounded border ${getThreatLevelColor(selectedPerson.threat_level)}`}>
                        {selectedPerson.threat_level.toUpperCase()}
                      </div>
                    </div>
                    <div>
                      <label className="text-xs text-slate-400">Status</label>
                      <div>{getStatusBadge(selectedPerson.status)}</div>
                    </div>
                  </div>

                  {selectedPerson.description && (
                    <div>
                      <label className="text-xs text-slate-400">Description</label>
                      <div className="text-white text-sm">{selectedPerson.description}</div>
                    </div>
                  )}

                  {selectedPerson.last_seen_at && (
                    <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                      <div className="flex items-center gap-2 text-yellow-400 mb-2">
                        <Clock className="w-4 h-4" />
                        <span className="text-xs font-semibold">Last Sighting</span>
                      </div>
                      <div className="text-white text-sm mb-1">
                        {new Date(selectedPerson.last_seen_at).toLocaleString()}
                      </div>
                      {selectedPerson.last_seen_location && (
                        <div className="flex items-center gap-1 text-slate-400 text-xs">
                          <MapPin className="w-3 h-3" />
                          {selectedPerson.last_seen_location}
                        </div>
                      )}
                    </div>
                  )}

                  <div>
                    <label className="text-xs text-slate-400">Added to Watchlist</label>
                    <div className="text-white text-sm">{new Date(selectedPerson.created_at).toLocaleDateString()}</div>
                  </div>

                  <div>
                    <label className="text-xs text-slate-400">Last Updated</label>
                    <div className="text-white text-sm">{new Date(selectedPerson.updated_at).toLocaleDateString()}</div>
                  </div>
                </div>

                <div className="space-y-2 pt-4 border-t border-slate-800">
                  <button className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                    View Detection History
                  </button>
                  <button className="w-full py-2 px-4 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors">
                    Edit Profile
                  </button>
                  {selectedPerson.status === 'active' && (
                    <button className="w-full py-2 px-4 bg-red-600/10 hover:bg-red-600/20 text-red-400 border border-red-500/30 rounded-lg transition-colors">
                      Remove from Watchlist
                    </button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 text-center sticky top-6">
              <UserX className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <p className="text-slate-400">Select an individual to view profile</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
