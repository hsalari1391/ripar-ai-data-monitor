export interface NetworkUsage {
  timestamp: string;
  hour: number;
  mobile: number; // in MB
  wifi: number; // in MB
  roaming: number; // in MB
  hotspot: number; // in MB
  vpn: number; // in MB
  background: number; // in MB
  foreground: number; // in MB
}

export interface InternetPackage {
  id: string;
  name: string;
  totalVolumeGB: number;
  remainingVolumeGB: number;
  startDate: string;
  endDate: string;
  autoRenewal: boolean;
  operatorName: string;
  notes: string;
  type: 'eSIM' | 'Mobile Data' | 'Travel' | 'Roaming' | 'Wi-Fi Custom';
  status: 'active' | 'exhausted' | 'expired';
}

export interface AppConsumption {
  name: string;
  packageName: string;
  category: 'Social' | 'Streaming' | 'System' | 'Gaming' | 'Work' | 'Finance';
  totalMB: number;
  wifiMB: number;
  mobileMB: number;
  backgroundMB: number;
  foregroundMB: number;
  lastActive: string;
  icon: string; // Lucide icon identifier
}

export interface NetworkQuality {
  currentType: 'LTE' | '5G' | 'Wi-Fi 6' | 'Wi-Fi 7' | 'Roaming LTE' | 'No Connection';
  signalStrengthDBm: number; // -120 to -30
  downloadSpeedMbps: number;
  uploadSpeedMbps: number;
  pingMs: number;
  jitterMs: number;
  packetLossPercent: number;
  stabilityScore: number; // 0 - 100
}

export interface GamificationState {
  xp: number;
  level: number;
  badges: Badge[];
  challenges: Challenge[];
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  icon: string;
}

export interface Challenge {
  id: string;
  title: string;
  target: string;
  progress: number;
  total: number;
  xpReward: number;
  completed: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface CodeTemplate {
  name: string;
  filename: string;
  layer: 'Domain' | 'Data' | 'UI' | 'DI' | 'Config' | 'Service';
  code: string;
}
