export type CameraType = 'drone' | 'bodycam' | 'cctv' | 'robot' | 'mobile';
export type CameraStatus = 'online' | 'offline' | 'maintenance';
export type DetectionType = 'weapon' | 'suspicious_activity' | 'facial_match' | 'prohibited_item';
export type Severity = 'low' | 'medium' | 'high' | 'critical';
export type ThreatStatus = 'pending' | 'acknowledged' | 'resolved' | 'false_positive';
export type ThreatLevel = 'low' | 'medium' | 'high' | 'critical';
export type WatchlistStatus = 'active' | 'captured' | 'cleared' | 'inactive';

export interface CameraSource {
  id: string;
  name: string;
  type: CameraType;
  location: string;
  stream_url?: string;
  status: CameraStatus;
  resolution: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  created_at: string;
}

export interface ThreatDetection {
  id: string;
  camera_id: string;
  camera_name?: string;
  detection_type: DetectionType;
  object_class: string;
  confidence_score: number;
  severity: Severity;
  bounding_box?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  snapshot_url?: string;
  status: ThreatStatus;
  metadata?: Record<string, any>;
  detected_at: string;
  acknowledged_at?: string;
  acknowledged_by?: string;
}

export interface WatchlistIndividual {
  id: string;
  name: string;
  alias?: string;
  threat_level: ThreatLevel;
  photo_url?: string;
  description?: string;
  last_seen_at?: string;
  last_seen_location?: string;
  status: WatchlistStatus;
  created_at: string;
  updated_at: string;
}

export interface AlertLog {
  id: string;
  alert_type: string;
  message: string;
  severity: Severity;
  source_camera_id?: string;
  related_detection_id?: string;
  created_at: string;
  dismissed_at?: string;
}

export interface AnalyticsSummary {
  date: string;
  total_detections: number;
  weapons_detected: number;
  suspicious_activities: number;
  facial_matches: number;
  false_positives: number;
  average_response_time: number;
  active_cameras: number;
}
