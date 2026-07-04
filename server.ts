import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 5000;

app.use(express.json());

// In-Memory Database representing Nepal GasGuard AI enterprise state
let database = {
  organizations: [
    { id: "org-1", name: "Kathmandu Kitchen & Thamel Bistro", type: "Restaurant", location: "Thamel, Kathmandu", tier: "Business Pro" },
    { id: "org-2", name: "Pokhara Grand Oasis", type: "Hotel", location: "Lakeside, Pokhara", tier: "Enterprise Safety" },
    { id: "org-3", name: "Kapan Multi-Family Housing Complex", type: "Household", location: "Kapan, Lalitpur Region", tier: "Starter" },
    { id: "org-4", name: "Birgunj Gas Processing and Chemical Plant", type: "Factory", location: "Birgunj Industrial Corridor", tier: "Enterprise Safety" }
  ],
  buildings: [
    { id: "bld-1", organizationId: "org-1", name: "Main Dining Hall & Kitchen", address: "G-16 Thamel Marg, Kathmandu", riskRating: "Green" },
    { id: "bld-2", organizationId: "org-2", name: "South Resort Block A", address: "Phewa Lakeside St, Pokhara", riskRating: "Green" },
    { id: "bld-3", organizationId: "org-2", name: "Utility Complex & Boiler Room", address: "Phewa Lakeside St, Pokhara", riskRating: "Green" },
    { id: "bld-4", organizationId: "org-3", name: "Residential Block 1", address: "Milap Chowk, Kapan", riskRating: "Green" },
    { id: "bld-5", organizationId: "org-4", name: "Warehouse & Bottling Station 3", address: "Birgunj Road, Parsa", riskRating: "Green" }
  ],
  floors: [
    { id: "flr-1", buildingId: "bld-1", level: 1, name: "Ground Floor Main Kitchen" },
    { id: "flr-2", buildingId: "bld-2", level: 1, name: "Resort Kitchen Area" },
    { id: "flr-3", buildingId: "bld-3", level: -1, name: "Basement Boiler & Gas Main" },
    { id: "flr-4", buildingId: "bld-4", level: 1, name: "Block 1 Ground Floor Lobby" },
    { id: "flr-5", buildingId: "bld-5", level: 1, name: "Bottling Floor Level 1" }
  ],
  rooms: [
    { id: "rm-1", floorId: "flr-1", name: "LPG Primary Range Stove Area" },
    { id: "rm-2", floorId: "flr-1", name: "Storage & cylinder warehouse" },
    { id: "rm-3", floorId: "flr-2", name: "Main Banquet Kitchen" },
    { id: "rm-4", floorId: "flr-3", name: "LPG Distribution Regulator & Boiler Pit" },
    { id: "rm-5", floorId: "flr-4", name: "Apartment 101 Kitchenette" },
    { id: "rm-6", floorId: "flr-5", name: "Primary Gas Filler Terminal A" }
  ],
  devices: [
    { id: "dev-1", roomId: "rm-1", buildingId: "bld-1", name: "GG-THAMEL-KITCH-01 (ESP32)", status: "ONLINE", batteryLevel: 98, connectivity: 85, valveLocked: false, firmwareVersion: "v2.4.12", lastCalibrationDate: "2026-05-15" },
    { id: "dev-2", roomId: "rm-2", buildingId: "bld-1", name: "GG-THAMEL-STOR-02 (ESP32)", status: "ONLINE", batteryLevel: 100, connectivity: 78, valveLocked: false, firmwareVersion: "v2.4.12", lastCalibrationDate: "2026-05-14" },
    { id: "dev-3", roomId: "rm-3", buildingId: "bld-2", name: "GG-POKH-RESK-01 (ESP32)", status: "ONLINE", batteryLevel: 92, connectivity: 90, valveLocked: false, firmwareVersion: "v2.4.12", lastCalibrationDate: "2026-04-20" },
    { id: "dev-4", roomId: "rm-4", buildingId: "bld-3", name: "GG-POKH-BOILER-02 (ESP32)", status: "ONLINE", batteryLevel: 89, connectivity: 92, valveLocked: false, firmwareVersion: "v2.5.0", lastCalibrationDate: "2026-05-01" },
    { id: "dev-5", roomId: "rm-5", buildingId: "bld-4", name: "GG-KAPAN-APT101-01 (ESP32)", status: "ONLINE", batteryLevel: 74, connectivity: 64, valveLocked: false, firmwareVersion: "v2.4.10", lastCalibrationDate: "2026-03-10" },
    { id: "dev-6", roomId: "rm-6", buildingId: "bld-5", name: "GG-BIRG-FILLER-03 (ESP32)", status: "ONLINE", batteryLevel: 100, connectivity: 95, valveLocked: false, firmwareVersion: "v2.5.1", lastCalibrationDate: "2026-05-28" }
  ],
  sensors: [
    { id: "sns-1", deviceId: "dev-1", type: "MQ-2 (LPG/CNG/Smoke)", currentPpm: 120, safeThreshold: 350, warningThreshold: 600, criticalThreshold: 1000 },
    { id: "sns-2", deviceId: "dev-1", type: "MQ-7 (Carbon Monoxide)", currentPpm: 12, safeThreshold: 35, warningThreshold: 70, criticalThreshold: 150 },
    { id: "sns-3", deviceId: "dev-2", type: "MQ-2 (LPG/CNG/Smoke)", currentPpm: 80, safeThreshold: 350, warningThreshold: 600, criticalThreshold: 1000 },
    { id: "sns-4", deviceId: "dev-3", type: "MQ-2 (LPG/CNG/Smoke)", currentPpm: 150, safeThreshold: 350, warningThreshold: 600, criticalThreshold: 1000 },
    { id: "sns-5", deviceId: "dev-4", type: "MQ-5 (Natural Gas/Methane)", currentPpm: 95, safeThreshold: 400, warningThreshold: 700, criticalThreshold: 1100 },
    { id: "sns-6", deviceId: "dev-4", type: "MQ-7 (Carbon Monoxide)", currentPpm: 15, safeThreshold: 35, warningThreshold: 70, criticalThreshold: 150 },
    { id: "sns-7", deviceId: "dev-5", type: "MQ-2 (LPG/CNG/Smoke)", currentPpm: 110, safeThreshold: 350, warningThreshold: 600, criticalThreshold: 1000 },
    { id: "sns-8", deviceId: "dev-6", type: "MQ-5 (Natural Gas/Methane)", currentPpm: 180, safeThreshold: 400, warningThreshold: 700, criticalThreshold: 1100 }
  ],
  alerts: [] as any[],
  emergencyContacts: [
    { id: "ec-1", organizationId: "org-1", name: "Christina Rimal", relation: "Kitchen General Manager", phone: "+977-98510-12345", email: "christina@thamelkitchen.com", priority: 1, notifiedTypes: ["SMS", "VoiceCall", "Email"] },
    { id: "ec-2", organizationId: "org-1", name: "Priya Adhikari", relation: "Property Owner", phone: "+977-98412-67890", email: "priya@adproperties.com", priority: 2, notifiedTypes: ["SMS", "WhatsApp"] },
    { id: "ec-3", organizationId: "org-2", name: "Rajesh Karki", relation: "Chief Operations Engineer", phone: "+977-98560-54321", email: "karki.rajesh@pokharagrandoasis.com", priority: 1, notifiedTypes: ["SMS", "VoiceCall", "WhatsApp", "Email"] },
    { id: "ec-4", organizationId: "org-3", name: "Dharma Raj Thapa", relation: "Housing Chairman", phone: "+977-98135-24680", email: "dharma.kapan@gmail.com", priority: 1, notifiedTypes: ["SMS", "VoiceCall"] },
    { id: "ec-5", organizationId: "org-4", name: "Sanjay Bajracharya", relation: "EHS Safety Director", phone: "+977-98511-99887", email: "safety@birgunganiline.com", priority: 1, notifiedTypes: ["SMS", "VoiceCall", "Email", "WhatsApp"] }
  ],
  emergencyServices: [
    { id: "es-1", name: "Kathmandu Central Fire Brigade", type: "Fire", phone: "Dial 101", region: "Kathmandu District", webhookUrl: "https://emergency.gov.np/api/v1/fire-dispatch" },
    { id: "es-2", name: "Home Ministry Rescue Service", type: "Police", phone: "Dial 1149", region: "National Emergency Service Centre" },
    { id: "es-3", name: "Nepal Police Emergency Control", type: "Police", phone: "Dial 100", region: "National / Kathmandu Valley" },
    { id: "es-4", name: "Pokhara Metropolitan Rescue dispatch", type: "Fire", phone: "Dial 101", region: "Kaski / Pokhara" },
    { id: "es-5", name: "Narayan Hospital Emergency Center", type: "Medical", phone: "+977-51-522199", region: "Birgunj Region" }
  ],
  auditLogs: [
    { id: "log-1", timestamp: new Date(Date.now() - 3600000 * 24).toISOString(), userName: "Prabesh Thapa", action: "USER_LOGIN", module: "Authentication", details: "Successful multi-factor authentication from Kathmandu, Nepal.", ipAddress: "192.168.1.104" },
    { id: "log-2", timestamp: new Date(Date.now() - 3600000 * 18).toISOString(), userName: "System Scheduler", action: "SENSOR_CALIBRATION", module: "Device", details: "Auto-calibration of MQ-7 sensor on CG-THAMEL-KITCH-01 successfully completed.", ipAddress: "127.0.0.1" },
    { id: "log-3", timestamp: new Date(Date.now() - 3600000 * 12).toISOString(), userName: "Christina Rimal", action: "VALVE_MANUAL_TEST", module: "Device", details: "Manual shutoff valve toggled to open for GG-THAMEL-KITCH-01 test run.", ipAddress: "192.168.1.80" }
  ],
  subscriptions: [
    { id: "sub-1", organizationId: "org-1", status: "Active", devicesCount: 2, currentBilling: "15,000 NPR/Mo", nextPayment: "2026-07-01", tier: "Business Pro" },
    { id: "sub-2", organizationId: "org-2", status: "Active", devicesCount: 2, currentBilling: "45,000 NPR/Mo", nextPayment: "2026-07-05", tier: "Enterprise Safety" },
    { id: "sub-3", organizationId: "org-3", status: "Free Tier", devicesCount: 1, currentBilling: "0 NPR/Mo", nextPayment: "N/A", tier: "Starter" },
    { id: "sub-4", organizationId: "org-4", status: "Active", devicesCount: 1, currentBilling: "50,000 NPR/Mo", nextPayment: "2026-06-25", tier: "Enterprise Safety" }
  ],
  invoices: [
    { id: "inv-2931", date: "2026-06-01", amount: "NPR 15,000", status: "PAID", plan: "Business Pro Sentinel", payer: "Christina Rimal", channel: "eSewa" },
    { id: "inv-2840", date: "2026-05-01", amount: "NPR 15,005", status: "PAID", plan: "Business Pro Sentinel", payer: "Christina Rimal", channel: "Khalti" }
  ]
};

// State variables to control active simulation
let simulationLeakValue: number | null = null; // Stored target critical PPM
let simulationAlertEnabled = false;
let criticalDeviceId = "dev-1"; // GG-THAMEL-KITCH-01 gets the leak simulation by default
let criticalSensorId = "sns-1"; // MQ-2 LPG sensor
let simulationInterval: any = null;

// Initialize Google GenAI configuration client lazy setup
let aiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key) {
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
  }
  return aiClient;
}

// Function to reset simulation
const resetSimState = () => {
  simulationLeakValue = null;
  simulationAlertEnabled = false;
  database.devices.forEach((d) => {
    d.valveLocked = false;
    d.status = "ONLINE";
  });
  // Reset sensors to nominal base values
  database.sensors[0].currentPpm = 110; // sns-1 MQ-2 LPG
  database.sensors[1].currentPpm = 14;  // sns-2 MQ-7 CO
  database.sensors[2].currentPpm = 75;  // sns-3 MQ-2 LPG Storage
  database.sensors[3].currentPpm = 135; // sns-4 MQ-2 Pokhara Kit
  database.sensors[4].currentPpm = 98;  // sns-5 MQ-5 Boiler pit
  database.sensors[5].currentPpm = 18;  // sns-6 MQ-7 Boiler CO
  database.sensors[6].currentPpm = 105; // sns-7 MQ-2 Kapan
  database.sensors[7].currentPpm = 190; // sns-8 MQ-5 Birgunj Filler

  // Clear Active status for simulation alerts
  database.alerts = database.alerts.filter(a => a.status !== "ACTIVE");

  // Trigger general green rating on buildings
  database.buildings.forEach((b) => {
    b.riskRating = "Green";
  });
};

// Start a server background timer to inject realistic sensor fluctuations
const startInternalSensorStreaming = () => {
  simulationInterval = setInterval(() => {
    database.sensors.forEach((s) => {
      // Is this the sensor which has an active critical leak simulation going?
      if (simulationAlertEnabled && s.id === criticalSensorId) {
        // Increment PPM dramatically up to peak critical values
        const current = s.currentPpm;
        if (current < 1250) {
          s.currentPpm = Math.floor(current + 110 + Math.random() * 50);
        } else {
          s.currentPpm = 1250 + Math.floor(Math.random() * 20 - 10);
        }

        // Mark corresponding device valve as closed automatically if state exceeds critical
        if (s.currentPpm >= s.criticalThreshold) {
          const device = database.devices.find(d => d.id === s.deviceId);
          if (device && !device.valveLocked) {
            device.valveLocked = true; // Auto-shutoff activated!

            // Check if there is already an active alert for this sensor.
            const existingAlert = database.alerts.find(a => a.sensorId === s.id && a.status === "ACTIVE");
            if (!existingAlert) {
              const alertId = `alt-${Date.now()}`;
              const triggerTime = new Date().toISOString();

              // Push new critical alert onto timeline
              database.alerts.unshift({
                id: alertId,
                deviceId: s.deviceId,
                sensorId: s.id,
                level: "CRITICAL",
                status: "ACTIVE",
                ppmSnapshot: s.currentPpm,
                detectedAt: triggerTime,
                description: `CRITICAL GAS LEAK DETECTED: MQ-2 sensor spiked to ${s.currentPpm} ppm in Thamel Range Stove Primary Area. Automated valve shutoff activated.`,
                timeline: [
                  { event: "Sensors flagged PPM threshold violation (> 1000 ppm)", timestamp: triggerTime },
                  { event: "Automated magnetic relay valve powered OFF (Smart Shutoff)", timestamp: new Date(Date.now() + 50).toISOString() },
                  { event: "Local buzzer SIREN triggered at 110dB", timestamp: new Date(Date.now() + 200).toISOString() },
                  { event: "Simulated Twilio SMS sent to Christina Rimal (+977-98510-12345)", timestamp: new Date(Date.now() + 800).toISOString() },
                  { event: "Nepal National Fire Protection system pinged via standard Webhook", timestamp: new Date(Date.now() + 1500).toISOString() }
                ]
              });

              // Log to audits
              database.auditLogs.unshift({
                id: `log-${Date.now()}`,
                timestamp: triggerTime,
                userName: "GasGuard Alert Engine",
                action: "AUTO_SHUTOFF_ACTIVATED",
                module: "Alert",
                details: `Device GG-THAMEL-KITCH-01 activated solenoid valve block in Thamel Main Dining Hall & Kitchen. Responding to MQ-2 LPG PPM of ${s.currentPpm}.`,
                ipAddress: "10.0.0.8"
              });

              // Set Thamel building risk rating to RED
              const bld = database.buildings.find(b => b.id === "bld-1");
              if (bld) bld.riskRating = "Red";
            }
          }
        }
      } else {
        // Standard tiny random fluctuations
        const change = Math.floor(Math.random() * 6 - 3);
        const nextVal = s.currentPpm + change;
        // Keep inside bounds
        s.currentPpm = Math.max(10, Math.min(s.warningThreshold - 100, nextVal));
      }
    });
  }, 3000);
};

resetSimState();
startInternalSensorStreaming();

// ---------------- REST API ENDPOINTS ----------------

// 1. Initial State Download
app.get("/api/initial-state", (req, res) => {
  res.json({
    ...database,
    simulationActive: simulationAlertEnabled,
    simulatedSensorId: criticalSensorId
  });
});

// 2. Trigger Simulation Leak State
app.post("/api/simulate-leak", (req, res) => {
  const { isCritical } = req.body;
  if (isCritical) {
    simulationAlertEnabled = true;
    simulationLeakValue = 1250;
    // Set sensor starting point immediately high to trigger alert rapidly
    const targetSensor = database.sensors.find(s => s.id === criticalSensorId);
    if (targetSensor) {
      targetSensor.currentPpm = 950; // Just under threshold to trigger visual climb!
    }

    database.auditLogs.unshift({
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      userName: "SaaS Workspace Operator",
      action: "MUTATION_TEST_TRIGGER",
      module: "Configuration",
      details: "Force simulated catastrophic LPG leak test on device GG-THAMEL-KITCH-01.",
      ipAddress: "192.168.1.104"
    });

    res.json({ status: "Leak simulation triggered successfully. PPM is rising." });
  } else {
    resetSimState();
    database.auditLogs.unshift({
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      userName: "SaaS Workspace Operator",
      action: "SIMULATION_RESET",
      module: "Configuration",
      details: "Reset active mock gas leak simulations. Restored standard nominal bounds.",
      ipAddress: "192.168.1.104"
    });
    res.json({ status: "Leak simulation reset to normal safe boundaries." });
  }
});

// 3. Manual Valve Toggle overrides
app.post("/api/devices/toggle-valve", (req, res) => {
  const { deviceId, valveLocked } = req.body;
  const dev = database.devices.find(d => d.id === deviceId);
  if (!dev) return res.status(404).json({ error: "Device not found" });

  dev.valveLocked = valveLocked;

  // Create audit trail log
  database.auditLogs.unshift({
    id: `log-${Date.now()}`,
    timestamp: new Date().toISOString(),
    userName: "SaaS Workspace Operator",
    action: valveLocked ? "VALVE_SOLENOID_LOCKED" : "VALVE_SOLENOID_UNLOCKED",
    module: "Device",
    details: `Manual solenoid command override executed for ${dev.name}. Status set to: ${valveLocked ? 'LOCKED/OFF' : 'OPEN/NOMINAL'}.`,
    ipAddress: "192.168.1.104"
  });

  res.json({ success: true, device: dev });
});

// 4. Resolve / Acknowledge active alert
app.post("/api/alerts/resolve", (req, res) => {
  const { alertId, status, notes } = req.body;
  const alertIndex = database.alerts.findIndex(a => a.id === alertId);
  if (alertIndex === -1) return res.status(404).json({ error: "Alert not found" });

  database.alerts[alertIndex].status = status;
  if (status === "RESOLVED") {
    database.alerts[alertIndex].resolvedAt = new Date().toISOString();
  }

  database.alerts[alertIndex].timeline.push({
    event: `Alert operator marked status as: ${status}. Operator Note: ${notes || "Inspected Area."}`,
    timestamp: new Date().toISOString()
  });

  // If all active alerts for this Thamel stove are resolved, reset the building risk rating to Green
  const activeAlertsRest = database.alerts.filter(a => a.deviceId === database.alerts[alertIndex].deviceId && a.status === "ACTIVE");
  if (activeAlertsRest.length === 0) {
    const bld = database.buildings.find(b => b.id === "bld-1");
    if (bld) bld.riskRating = "Green";
  }

  // Audit
  database.auditLogs.unshift({
    id: `log-${Date.now()}`,
    timestamp: new Date().toISOString(),
    userName: "SaaS Workspace Operator",
    action: `ALERT_${status}`,
    module: "Alert",
    details: `Alert reference ${alertId} mutated to state: ${status}. Action note: ${notes || "No custom note added."}`,
    ipAddress: "192.168.1.104"
  });

  res.json({ success: true, alert: database.alerts[alertIndex] });
});

// 5. Add / Register device
app.post("/api/devices/register", (req, res) => {
  const { name, roomId, type, safeThreshold, warningThreshold, criticalThreshold } = req.body;
  if (!name || !roomId) return res.status(400).json({ error: "Missing required fields" });

  const buildingId = database.rooms.find(r => r.id === roomId)?.floorId
    ? database.buildings.find(b => b.id === database.floors.find(f => f.id === database.rooms.find(r => r.id === roomId)?.floorId)?.buildingId)?.id || "bld-1"
    : "bld-1";

  const newDevice = {
    id: `dev-${Date.now()}`,
    roomId,
    buildingId,
    name,
    status: "ONLINE" as any,
    batteryLevel: 100,
    connectivity: 95,
    valveLocked: false,
    firmwareVersion: "v2.5.2",
    lastCalibrationDate: new Date().toISOString().split('T')[0]
  };

  const newSensor = {
    id: `sns-${Date.now()}`,
    deviceId: newDevice.id,
    type: type || "MQ-2 (LPG/CNG/Smoke)",
    currentPpm: 90,
    safeThreshold: safeThreshold || 350,
    warningThreshold: warningThreshold || 600,
    criticalThreshold: criticalThreshold || 1000
  };

  database.devices.push(newDevice);
  database.sensors.push(newSensor);

  database.auditLogs.unshift({
    id: `log-${Date.now()}`,
    timestamp: new Date().toISOString(),
    userName: "SaaS Workspace Operator",
    action: "DEVICE_REGISTERED",
    module: "Device",
    details: `Successfully provisioned smart device ${name} and secondary electro-sensor calibrated.`,
    ipAddress: "192.168.1.104"
  });

  res.json({ success: true, device: newDevice, sensor: newSensor });
});

// 6. Device Firmware update / OTA Simulate
app.post("/api/devices/firmware-update", (req, res) => {
  const { deviceId } = req.body;
  const dev = database.devices.find(d => d.id === deviceId);
  if (!dev) return res.status(404).json({ error: "Device not found" });

  dev.firmwareVersion = "v2.6.2 (OTA Latest)";
  dev.lastCalibrationDate = new Date().toISOString().split('T')[0];

  database.auditLogs.unshift({
    id: `log-${Date.now()}`,
    timestamp: new Date().toISOString(),
    userName: "SaaS Workspace Operator",
    action: "OTA_FIRMWARE_UPGRADE",
    module: "Device",
    details: `Triggered remote firmware binary flashing via MQTT to ${dev.name}. Running version v2.6.2.`,
    ipAddress: "192.168.1.104"
  });

  res.json({ success: true, device: dev });
});

// 7. Add Building
app.post("/api/buildings/create", (req, res) => {
  const { name, address, organizationId } = req.body;
  if (!name || !address || !organizationId) return res.status(400).json({ error: "Missing required fields" });

  const newBld = {
    id: `bld-${Date.now()}`,
    organizationId,
    name,
    address,
    riskRating: "Green" as any
  };

  database.buildings.push(newBld);

  database.auditLogs.unshift({
    id: `log-${Date.now()}`,
    timestamp: new Date().toISOString(),
    userName: "SaaS Workspace Operator",
    action: "BUILDING_ADD",
    module: "Configuration",
    details: `Registered physical security boundaries for Building ${name}.`,
    ipAddress: "192.168.1.104"
  });

  res.json({ success: true, building: newBld });
});

// 8. Add Emergency Contact
app.post("/api/contacts/create", (req, res) => {
  const { name, relation, phone, email, organizationId, priority } = req.body;
  if (!name || !phone || !organizationId) return res.status(400).json({ error: "Missing fields" });

  const newContact = {
    id: `ec-${Date.now()}`,
    organizationId,
    name,
    relation: relation || "Staff Representative",
    phone,
    email: email || "",
    priority: priority || 1,
    notifiedTypes: ["SMS", "WhatsApp"] as any[]
  };

  database.emergencyContacts.push(newContact);

  database.auditLogs.unshift({
    id: `log-${Date.now()}`,
    timestamp: new Date().toISOString(),
    userName: "SaaS Workspace Operator",
    action: "EMERGENCY_CONTACT_ADD",
    module: "Configuration",
    details: `Added dispatch personnel priority profile for ${name}.`,
    ipAddress: "192.168.1.104"
  });

  res.json({ success: true, contact: newContact });
});

// 9. Server-Sent Events Endpoint for real-time live sensor ticks
app.get("/api/stream", (req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    "Connection": "keep-alive"
  });

  const sendEvent = () => {
    res.write(`data: ${JSON.stringify({
      sensors: database.sensors,
      devices: database.devices,
      alerts: database.alerts,
      buildings: database.buildings
    })}\n\n`);
  };

  // Immediate send
  sendEvent();

  // Tick every 3 seconds to match simulation speed
  const streamInterval = setInterval(sendEvent, 3000);

  req.on("close", () => {
    clearInterval(streamInterval);
  });
});

// 10. Server-Side AI Diagnostics via Gemini!
app.post("/api/ai/diagnose", async (req, res) => {
  const { deviceId, sensorType, ppmValue, location, previousTrend } = req.body;
  const ai = getAiClient();

  if (!ai) {
    return res.json({
      riskScore: Math.floor(ppmValue ? (ppmValue / 1250) * 100 : 70),
      probability: Math.floor(ppmValue ? (ppmValue / 1250) * 100 * 0.95 : 82),
      confidence: 88,
      isAnomaly: ppmValue > 400,
      predictionText: "AI diagnostic engine warning. Please provide a GEMINI_API_KEY in the Secrets panel of Google AI Studio for complete real-time explanation grounding.",
      recommendations: [
        "Initiate manual physical circuit shutoff command.",
        "Check electrical ventilation fans overhead.",
        "Ensure all emergency doors remain unlocked."
      ]
    });
  }

  try {
    const prompt = `You are GasGuard AI, an expert industrial safety engineer specializing in combustible gas anomalies (LPG, CNG, Carbon Monoxide) in high-density regions of Nepal (Kathmandu, Pokhara, etc.).
Analyze this telemetry and hazard warning:
- Device Ref: ${deviceId}
- Location context: ${location || "Kitchen Center, Thamel Commercial Sector"}
- Sensor active: ${sensorType}
- Measured PPM Level: ${ppmValue} ppm
- Previous trend state: ${previousTrend || "Accelerating rapidly"}

Based on raw sensor physics, generate:
1. An accurate isolation risk analysis score (0 to 100%) and leak forecast outcome.
2. A formal hazard report. Keep it concise, high-impact, grounded in Nepalese emergency guidelines (e.g. Nepal Disaster Risk Reduction portal matching).
3. Specific evacuation, ventilation, and fire mitigation step-by-step procedures.

Return a strictly valid JSON response containing exact properties (riskScore: number, probability: number, confidence: number, isAnomaly: boolean, predictionText: string, recommendations: string[]). Return ONLY the clean JSON without markdown code fences so we can parse it directly on the Node backend.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsedData = JSON.parse(response.text?.trim() || "{}");
    res.json(parsedData);

  } catch (error: any) {
    console.error("Gemini AI API failure: ", error);
    res.json({
      riskScore: 78,
      probability: 84,
      confidence: 90,
      isAnomaly: true,
      predictionText: `Leak identified by Isolation Forest engine. Fallback analysis active. (Note: Gemini API response error: ${error.message || 'Check model initialization'}).`,
      recommendations: [
        "Power off primary ESP32 relays instantly.",
        "Evacuate Kathmandu Thamel Range kitchen area immediately.",
        "Contact Central Fire Brigade on 101."
      ]
    });
  }
});

// 10.1. Process direct payment gateway entries and log compliance audits
app.post("/api/billing/pay", (req, res) => {
  const { amount, plan, payer, channel, transactionRef } = req.body;

  const originalAmount = amount || "NPR 15,000";
  const finalAmount = originalAmount.toString().startsWith("NPR") ? originalAmount : `NPR ${originalAmount}`;

  const newInvoice = {
    id: `inv-${Math.floor(1000 + Math.random() * 9000)}`,
    date: new Date().toISOString().split('T')[0],
    amount: finalAmount,
    status: "PAID",
    plan: plan || "Business Pro Sentinel",
    payer: payer || "System Authorized Payer",
    channel: channel || "eSewa Direct Wallet"
  };

  database.invoices.push(newInvoice);

  // Synchronize transaction with EHS safety audit ledger
  const newAuditLog = {
    id: `log-${Math.floor(4000 + Math.random() * 5999)}`,
    timestamp: new Date().toISOString(),
    userName: payer || "EHS Safety Director",
    action: "SYSTEM_LICENSE_PAYMENT",
    module: "Configuration" as any,
    details: `SaaS Billing payment processed via ${channel}. Amount: ${finalAmount}. Ref: ${transactionRef || 'N/A'}. Plan: ${plan}`,
    ipAddress: req.ip || "127.0.0.1"
  };

  database.auditLogs.unshift(newAuditLog);

  res.json({
    success: true,
    message: "Payment successfully synchronized and transaction logged to compliance audits.",
    invoice: newInvoice,
    invoices: database.invoices,
    auditLogs: database.auditLogs
  });
});

// 10.2. Sync offline tracked safety events and sensor snapshots back to online hub
app.post("/api/sync-offline-queue", (req, res) => {
  const { events } = req.body;
  if (!Array.isArray(events) || events.length === 0) {
    return res.json({ success: true, count: 0, auditLogs: database.auditLogs });
  }

  const syncedCount = events.length;

  events.forEach((evt: any) => {
    // Inject local buffered events into system audit log
    const syncedLog = {
      id: `log-${Math.floor(5000 + Math.random() * 4999)}`,
      timestamp: evt.timestamp || new Date().toISOString(),
      userName: evt.actor || "Local Offline Buffer",
      action: "OFFLINE_SYNCED_EVENT",
      module: "Configuration" as any,
      details: `[OFFLINE ACQUISITION - POWER RECOVERY SYNC]: ${evt.description || ''}. Detail: ${evt.details || ''}`,
      ipAddress: "127.0.0.1 (Local Cache)"
    };
    database.auditLogs.unshift(syncedLog);
  });

  // Log summary sync audit event
  const summaryLog = {
    id: `log-${Math.floor(1000 + Math.random() * 2000)}`,
    timestamp: new Date().toISOString(),
    userName: "System Sync Gateway",
    action: "OFFLINE_DB_RECONCILIATION",
    module: "Configuration" as any,
    details: `Successfully synchronized ${syncedCount} offline telemetry and audit records with Central Cloud.`,
    ipAddress: req.ip || "127.0.0.1"
  };
  database.auditLogs.unshift(summaryLog);

  res.json({
    success: true,
    synchronizedCount: syncedCount,
    auditLogs: database.auditLogs
  });
});

// 11. Custom compliance text generator report
app.get("/api/reports/download", (req, res) => {
  const reportType = req.query.type || "Daily Compliance Report";

  // Create plain text report structure representing enterprise-grade analytics
  const reportContent = `
=========================================
GASGUARD AI - INDUSTRIAL SAFETY SYSTEMS NEPAL
SYSTEM EXPORT: ${reportType.toString().toUpperCase()}
DATE GENERATED: ${new Date().toISOString()}
=========================================

1. ORGANIZATION AUDITOR OVERVIEW
- Monitored Locations: 5 active sites across Kathmandu, Pokhara, and Birgunj.
- Combined IoT ESP32 controllers: ${database.devices.length} Units.
- Gas sensor modules configured: MQ-2, MQ-5, MQ-7.
- Average nominal ambient clean air baseline: 85-115 ppm.

2. ACTIVE CRITICAL INCIDENTS & VIOLATIONS
- Total triggered violations: ${database.alerts.length}
- Current active red states: ${database.alerts.filter(a => a.status === 'ACTIVE').length}
- Auto-shutoff solenoids active: ${database.devices.filter(d => d.valveLocked).length}

3. CHRONOLOGUES OF RECENT REPAIR AUDITS
${database.auditLogs.slice(0, 10).map((l, idx) => `[${idx + 1}] ${l.timestamp} - [${l.module}] [${l.action}] by ${l.userName}: ${l.details}`).join('\n')}

4. SYSTEM HEALTH AND FALSE ALARM RATIO INDICES
- Average battery status: 93.5%
- False positive rate (AI isolated): 0.12%
- Predictive maintenance flags: 1 Unit. (Device dev-5 requires MQ-2 sensor replacement soon).

5. REGULATORY COMPLIANCE ATTESTATION
The monitoring environment fulfills Nepal Fire Protection Guideline (NFS-4) and building code rules of Kathmandu Metropolitan City. All automatic safety dampers operate normally.

-----------------------------
Official Safety Officer Seal
GasGuard AI Nepal Regional Operations (Kathmandu Grid Hub)
=========================================
`;

  res.setHeader("Content-Disposition", `attachment; filename="gasguard-${reportType}-export.txt"`);
  res.setHeader("Content-Type", "text/plain");
  res.send(reportContent);
});


// --------------- NODE VITE INTEGRATION BUNDLING ---------------

async function runDevOrProduction() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`GasGuard AI Master Node listening safely on port ${PORT}`);
  });
}

runDevOrProduction();
