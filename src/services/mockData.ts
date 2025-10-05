import type {
  CameraSource,
  ThreatDetection,
  WatchlistIndividual,
  AlertLog,
  AnalyticsSummary
} from '../types/surveillance';

export const mockCameras: CameraSource[] = [
  {
    id: 'cam-001',
    name: 'Main Gate Camera 1',
    type: 'cctv',
    location: 'Main Entrance',
    status: 'online',
    resolution: '4K',
    coordinates: { lat: 28.6139, lng: 77.2090 },
    created_at: new Date().toISOString()
  },
  {
    id: 'cam-002',
    name: 'Drone Unit Alpha',
    type: 'drone',
    location: 'Perimeter Patrol',
    status: 'online',
    resolution: '1080p',
    coordinates: { lat: 28.6145, lng: 77.2095 },
    created_at: new Date().toISOString()
  },
  {
    id: 'cam-003',
    name: 'BodyCam Officer-12',
    type: 'bodycam',
    location: 'Mobile Unit',
    status: 'online',
    resolution: '720p',
    created_at: new Date().toISOString()
  },
  {
    id: 'cam-004',
    name: 'Parking Lot CCTV-3',
    type: 'cctv',
    location: 'Parking Area B',
    status: 'online',
    resolution: '1080p',
    coordinates: { lat: 28.6135, lng: 77.2085 },
    created_at: new Date().toISOString()
  },
  {
    id: 'cam-005',
    name: 'Robot Patrol Unit-5',
    type: 'robot',
    location: 'Building Corridor',
    status: 'maintenance',
    resolution: '1080p',
    created_at: new Date().toISOString()
  },
  {
    id: 'cam-006',
    name: 'Rear Gate Camera 2',
    type: 'cctv',
    location: 'Service Entrance',
    status: 'online',
    resolution: '4K',
    coordinates: { lat: 28.6130, lng: 77.2100 },
    created_at: new Date().toISOString()
  }
];

export const mockThreats: ThreatDetection[] = [
  {
    id: 'threat-001',
    camera_id: 'cam-001',
    camera_name: 'Main Gate Camera 1',
    detection_type: 'weapon',
    object_class: 'Knife',
    confidence_score: 0.94,
    severity: 'critical',
    status: 'pending',
    detected_at: new Date(Date.now() - 2 * 60000).toISOString(),
    snapshot_url: 'https://images.pexels.com/photos/8369648/pexels-photo-8369648.jpeg'
  },
  {
    id: 'threat-002',
    camera_id: 'cam-002',
    camera_name: 'Drone Unit Alpha',
    detection_type: 'suspicious_activity',
    object_class: 'Loitering',
    confidence_score: 0.87,
    severity: 'high',
    status: 'acknowledged',
    detected_at: new Date(Date.now() - 5 * 60000).toISOString(),
    acknowledged_at: new Date(Date.now() - 3 * 60000).toISOString(),
    acknowledged_by: 'Officer Kumar',
    snapshot_url: 'https://images.pexels.com/photos/2173382/pexels-photo-2173382.jpeg'
  },
  {
    id: 'threat-003',
    camera_id: 'cam-004',
    camera_name: 'Parking Lot CCTV-3',
    detection_type: 'prohibited_item',
    object_class: 'Unattended Bag',
    confidence_score: 0.91,
    severity: 'high',
    status: 'pending',
    detected_at: new Date(Date.now() - 8 * 60000).toISOString(),
    snapshot_url: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg'
  },
  {
    id: 'threat-004',
    camera_id: 'cam-003',
    camera_name: 'BodyCam Officer-12',
    detection_type: 'facial_match',
    object_class: 'Watchlist Match',
    confidence_score: 0.89,
    severity: 'critical',
    status: 'pending',
    detected_at: new Date(Date.now() - 1 * 60000).toISOString(),
    snapshot_url: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg'
  }
];

export const mockWatchlist: WatchlistIndividual[] = [
  {
    id: 'watch-001',
    name: 'Subject Alpha',
    alias: 'Unknown',
    threat_level: 'critical',
    status: 'active',
    description: 'Suspected in multiple security incidents',
    last_seen_at: new Date(Date.now() - 1 * 60000).toISOString(),
    last_seen_location: 'Main Entrance',
    photo_url: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
    created_at: new Date(Date.now() - 30 * 24 * 60 * 60000).toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'watch-002',
    name: 'Subject Beta',
    threat_level: 'high',
    status: 'active',
    description: 'Known associate of criminal organizations',
    last_seen_at: new Date(Date.now() - 2 * 24 * 60 * 60000).toISOString(),
    last_seen_location: 'Sector 5',
    photo_url: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg',
    created_at: new Date(Date.now() - 60 * 24 * 60 * 60000).toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'watch-003',
    name: 'Subject Gamma',
    threat_level: 'medium',
    status: 'captured',
    description: 'Detained for questioning',
    last_seen_at: new Date(Date.now() - 5 * 24 * 60 * 60000).toISOString(),
    last_seen_location: 'Central Station',
    photo_url: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
    created_at: new Date(Date.now() - 90 * 24 * 60 * 60000).toISOString(),
    updated_at: new Date().toISOString()
  }
];

export const mockAlerts: AlertLog[] = [
  {
    id: 'alert-001',
    alert_type: 'WEAPON DETECTED',
    message: 'Knife detected at Main Gate Camera 1 with 94% confidence',
    severity: 'critical',
    source_camera_id: 'cam-001',
    related_detection_id: 'threat-001',
    created_at: new Date(Date.now() - 2 * 60000).toISOString()
  },
  {
    id: 'alert-002',
    alert_type: 'WATCHLIST MATCH',
    message: 'Subject Alpha identified by BodyCam Officer-12',
    severity: 'critical',
    source_camera_id: 'cam-003',
    related_detection_id: 'threat-004',
    created_at: new Date(Date.now() - 1 * 60000).toISOString()
  },
  {
    id: 'alert-003',
    alert_type: 'UNATTENDED ITEM',
    message: 'Suspicious unattended bag in Parking Lot CCTV-3',
    severity: 'high',
    source_camera_id: 'cam-004',
    related_detection_id: 'threat-003',
    created_at: new Date(Date.now() - 8 * 60000).toISOString()
  }
];

export const mockAnalytics: AnalyticsSummary = {
  date: new Date().toISOString().split('T')[0],
  total_detections: 47,
  weapons_detected: 8,
  suspicious_activities: 23,
  facial_matches: 12,
  false_positives: 4,
  average_response_time: 1.8,
  active_cameras: 5
};

export const generateRealtimeData = () => {
  const detectionTypes: Array<'weapon' | 'suspicious_activity' | 'facial_match' | 'prohibited_item'> =
    ['weapon', 'suspicious_activity', 'facial_match', 'prohibited_item'];
  const objectClasses: Record<string, string[]> = {
    weapon: ['Knife', 'Gun', 'Explosive Device'],
    suspicious_activity: ['Loitering', 'Aggressive Behavior', 'Running', 'Trespassing'],
    facial_match: ['Watchlist Match'],
    prohibited_item: ['Unattended Bag', 'Suspicious Package']
  };

  const randomType = detectionTypes[Math.floor(Math.random() * detectionTypes.length)];
  const randomCamera = mockCameras[Math.floor(Math.random() * mockCameras.length)];
  const randomClass = objectClasses[randomType][Math.floor(Math.random() * objectClasses[randomType].length)];

  return {
    id: `threat-${Date.now()}`,
    camera_id: randomCamera.id,
    camera_name: randomCamera.name,
    detection_type: randomType,
    object_class: randomClass,
    confidence_score: 0.85 + Math.random() * 0.15,
    severity: randomType === 'weapon' || randomType === 'facial_match' ? 'critical' : 'high',
    status: 'pending' as const,
    detected_at: new Date().toISOString()
  };
};
