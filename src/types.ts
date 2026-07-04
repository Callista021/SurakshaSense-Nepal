export enum UserRole {
  SUPER_ADMIN = "SUPER_ADMIN",
  ORG_ADMIN = "ORG_ADMIN",
  SAFETY_OFFICER = "SAFETY_OFFICER",
  TECHNICIAN = "TECHNICIAN",
  USER = "USER"
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  organizationId?: string;
  avatarUrl?: string;
}

export interface Organization {
  id: string;
  name: string;
  type: "Household" | "Restaurant" | "Hotel" | "Hospital" | "Factory" | "Commercial" | "Government";
  location: string;
  tier: "Starter" | "Business Pro" | "Enterprise Safety";
}

export interface Building {
  id: string;
  organizationId: string;
  name: string;
  address: string;
  riskRating: "Green" | "Yellow" | "Orange" | "Red";
}

export interface Floor {
  id: string;
  buildingId: string;
  level: number;
  name: string;
}

export interface Room {
  id: string;
  floorId: string;
  name: string;
  layoutGrid?: string; // Mapped positions
}

export enum SensorType {
  MQ2_LPG = "MQ-2 (LPG/CNG/Smoke)",
  MQ5_CNG = "MQ-5 (Natural Gas/Methane)",
  MQ7_CO = "MQ-7 (Carbon Monoxide)"
}

export enum DeviceStatus {
  ONLINE = "ONLINE",
  OFFLINE = "OFFLINE",
  MAINTENANCE = "MAINTENANCE"
}

export interface Device {
  id: string;
  roomId: string;
  buildingId: string;
  name: string; // e.g. "Kitchen-South-ESP32"
  status: DeviceStatus;
  batteryLevel: number; // 0-100
  connectivity: number; // -dBm signal strength or %
  valveLocked: boolean; // Automatic shutoff valve
  firmwareVersion: string;
  lastCalibrationDate: string;
}

export interface Sensor {
  id: string;
  deviceId: string;
  type: SensorType;
  currentPpm: number;
  safeThreshold: number; // ppm safety threshold
  warningThreshold: number;
  criticalThreshold: number;
}

export interface SensorReading {
  id: string;
  sensorId: string;
  timestamp: string;
  ppmValue: number;
  voltage?: number;
}

export enum AlertLevel {
  SAFE = "SAFE",
  MODERATE = "MODERATE",
  HIGH = "HIGH",
  CRITICAL = "CRITICAL"
}

export enum AlertStatus {
  ACTIVE = "ACTIVE",
  ACKNOWLEDGED = "ACKNOWLEDGED",
  DISPATCHED = "DISPATCHED",
  RESOLVED = "RESOLVED"
}

export interface Alert {
  id: string;
  deviceId: string;
  sensorId: string;
  level: AlertLevel;
  status: AlertStatus;
  ppmSnapshot: number;
  detectedAt: string;
  resolvedAt?: string;
  description: string;
  timeline: {
    event: string;
    timestamp: string;
  }[];
}

export interface EmergencyContact {
  id: string;
  organizationId: string;
  name: string;
  relation: string;
  phone: string;
  email: string;
  priority: number;
  notifiedTypes: ("SMS" | "VoiceCall" | "WhatsApp" | "Email")[];
}

export interface EmergencyService {
  id: string;
  name: string; // e.g. "Kathmandu Metropolitan Fire Brigade"
  type: "Fire" | "Police" | "Medical" | "Sajha Swasthya";
  phone: string;
  region: string; // e.g. "Kathmandu Valley"
  webhookUrl?: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  userId?: string;
  userName?: string;
  action: string;
  module: "Authentication" | "Device" | "Alert" | "Service" | "Configuration";
  details: string;
  ipAddress: string;
}

export interface AIAnalysis {
  riskScore: number;       // 0-100
  probability: number;     // 0-100 (probability of a forecast leak)
  confidence: number;      // 0-100 (confidence in Isolation Forest result)
  isAnomaly: boolean;
  predictionText: string;
  recommendations: string[];
}
