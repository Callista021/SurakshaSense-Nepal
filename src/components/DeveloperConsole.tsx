import React, { useState } from "react";
import { Terminal, Database, Server, GitBranch, Shield, Zap, FileCode, CheckCircle, ChevronRight, Copy } from "lucide-react";

export default function DeveloperConsole() {
  const [activeTab, setActiveTab] = useState<"arch" | "erd" | "api" | "docker" | "k8s" | "cicd" | "deploy">("arch");
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const codeSnippets = {
    docker: `## ========================================================
## GasGuard AI - High Performance IoT Web Backend Node/Express Container
## ========================================================
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
COPY --from=builder /app/dist ./dist
COPY package*.json ./
RUN npm ci --only=production

EXPOSE 3000
CMD ["node", "dist/server.js"]`,

    k8s: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: gasguard-backend
  namespace: gasguard-prod
  labels:
    app: gasguard-ai
    tier: backend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: gasguard-ai
  template:
    metadata:
      labels:
        app: gasguard-ai
    spec:
      containers:
      - name: backend-engine
        image: gcr.io/gasguard-prod-382/backend:v2.4.0
        ports:
        - containerPort: 3000
        envFrom:
        - secretRef:
            name: gasguard-secrets
        resources:
          limits:
            cpu: "500m"
            memory: "512Mi"
          requests:
            cpu: "250m"
            memory: "256Mi"
---
apiVersion: v1
kind: Service
metadata:
  name: gasguard-service
  namespace: gasguard-prod
spec:
  type: ClusterIP
  ports:
  - port: 80
    targetPort: 3000
  selector:
    app: gasguard-ai`,

    cicd: `name: GasGuard AI Production Deployment CI/CD

on:
  push:
    branches: [ "main" ]

jobs:
  test-and-lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: 18
          cache: 'npm'
      - run: npm ci
      - run: npm run lint

  build-and-push-gcr:
    needs: test-and-lint
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Authenticate GCP
        uses: google-github-actions/auth@v1
        with:
          credentials_json: \${{ secrets.GCP_SA_KEY }}
      - name: Configure Docker to use GCR
        run: gcloud auth configure-docker
      - name: Build and Push Tagged Image
        run: |
          docker build -t gcr.io/gasguard-prod/backend:\${{ github.sha }} .
          docker push gcr.io/gasguard-prod/backend:\${{ github.sha }}`,

    deploy: `=========================================
GCP CLOUD RUN PRODUCTION DEPLOYMENT GUIDE
=========================================

1. Initial Environment Setup
$ gcloud auth login
$ gcloud config set project gasguard-ai-nepal

2. Build and Containerize using Google Cloud Build
$ gcloud builds submit --tag gcr.io/gasguard-ai-nepal/app:v1.0.0

3. Deploy Container directly to managed Cloud Run instance
$ gcloud run deploy gasguard-app \\
    --image gcr.io/gasguard-ai-nepal/app:v1.0.0 \\
    --platform managed \\
    --region asia-south1 \\
    --set-env-vars="NODE_ENV=production,PORT=3000" \\
    --set-secrets="GEMINI_API_KEY=GEMINI_API_KEY:latest" \\
    --allow-unauthenticated \\
    --port=3000

4. Configure Custom Domain mapping for Kathmandu Center
- Bind domain dashboard.gasguard.com.np using Google Cloud Domains & DNS routing.`
  };

  return (
    <div className="w-full bg-slate-900/60 rounded-xl border border-slate-800 backdrop-blur-md overflow-hidden" id="dev-console-parent">
      {/* Console Header */}
      <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4 bg-slate-950/60">
        <div className="flex items-center gap-3">
          <Terminal className="h-5 w-5 text-emerald-400" />
          <h2 className="font-display font-medium text-slate-200">GasGuard AI Developer Studio Deliverables</h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="font-mono text-xs text-slate-400">Nepal Hub Service Active</span>
        </div>
      </div>

      {/* Navigation Rails */}
      <div className="flex flex-wrap border-b border-slate-800 bg-slate-900/40 p-2 gap-1">
        <button
          onClick={() => setActiveTab("arch")}
          className={`flex items-center gap-2 px-4 py-2 rounded-md font-mono text-xs transition ${
            activeTab === "arch" ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : "hover:bg-slate-800/50 text-slate-400"
          }`}
          id="tab-arch"
        >
          <Server className="h-3.5 w-3.5" /> System Architecture
        </button>
        <button
          onClick={() => setActiveTab("erd")}
          className={`flex items-center gap-2 px-4 py-2 rounded-md font-mono text-xs transition ${
            activeTab === "erd" ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : "hover:bg-slate-800/50 text-slate-400"
          }`}
          id="tab-erd"
        >
          <Database className="h-3.5 w-3.5" /> Database ERD
        </button>
        <button
          onClick={() => setActiveTab("api")}
          className={`flex items-center gap-2 px-4 py-2 rounded-md font-mono text-xs transition ${
            activeTab === "api" ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : "hover:bg-slate-800/50 text-slate-400"
          }`}
          id="tab-api"
        >
          <Shield className="h-3.5 w-3.5" /> API Documentation
        </button>
        <button
          onClick={() => setActiveTab("docker")}
          className={`flex items-center gap-2 px-4 py-2 rounded-md font-mono text-xs transition ${
            activeTab === "docker" ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : "hover:bg-slate-800/50 text-slate-400"
          }`}
          id="tab-docker"
        >
          <FileCode className="h-3.5 w-3.5" /> Docker config
        </button>
        <button
          onClick={() => setActiveTab("k8s")}
          className={`flex items-center gap-2 px-4 py-2 rounded-md font-mono text-xs transition ${
            activeTab === "k8s" ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : "hover:bg-slate-800/50 text-slate-400"
          }`}
          id="tab-k8s"
        >
          <Zap className="h-3.5 w-3.5" /> Kubernetes Spec
        </button>
        <button
          onClick={() => setActiveTab("cicd")}
          className={`flex items-center gap-2 px-4 py-2 rounded-md font-mono text-xs transition ${
            activeTab === "cicd" ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : "hover:bg-slate-800/50 text-slate-400"
          }`}
          id="tab-cicd"
        >
          <GitBranch className="h-3.5 w-3.5" /> GitHub CI/CD
        </button>
        <button
          onClick={() => setActiveTab("deploy")}
          className={`flex items-center gap-2 px-4 py-2 rounded-md font-mono text-xs transition ${
            activeTab === "deploy" ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : "hover:bg-slate-800/50 text-slate-400"
          }`}
          id="tab-deploy"
        >
          <CheckCircle className="h-3.5 w-3.5" /> Deployment Guide
        </button>
      </div>

      {/* Pane Content */}
      <div className="p-6 h-[460px] overflow-y-auto bg-slate-950 font-mono text-xs leading-relaxed text-slate-300">
        
        {/* TAB 1: ARCHITECTURE */}
        {activeTab === "arch" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-emerald-400 font-bold">Domain-Driven Microservices Architecture (GCP Cloud-Run Enabled)</span>
              <span className="text-slate-500 text-[10px]">VER: 1.2.0</span>
            </div>
            
            {/* Architectural Layout Graph */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center mt-2">
              <div className="p-3 bg-slate-930 border border-slate-800 rounded-md">
                <span className="text-emerald-300 font-bold block mb-1">[IoT HARDWARE LAYER]</span>
                <span className="text-slate-400 block text-[10px]">ESP32, MQ-2, MQ-5, MQ-7 Electro Gas Sensors + Mechanical Relays</span>
                <div className="h-4 w-0.5 bg-slate-800 mx-auto my-2"></div>
                <span className="text-slate-500 block text-[9px]">MQTT / HTTPS WebSockets</span>
              </div>
              <div className="p-3 bg-slate-930 border border-slate-800 rounded-md">
                <span className="text-amber-400 font-bold block mb-1">[INGRESS BLOCK & ALB]</span>
                <span className="text-slate-400 block text-[10px]">NGINX Reverse Proxy, Cloud Armor (OWASP Top 10 shielding)</span>
                <div className="h-4 w-0.5 bg-slate-800 mx-auto my-2"></div>
                <span className="text-slate-500 block text-[9px]">WSS Routing, JWT Validation</span>
              </div>
              <div className="p-3 bg-slate-930 border border-slate-800 rounded-md">
                <span className="text-blue-400 font-bold block mb-1">[CORE SAAS SERVICES]</span>
                <span className="text-slate-400 block text-[10px]">Node.js NestJS Microservices, Emergency Alerts, FCM Engine</span>
                <div className="h-4 w-0.5 bg-slate-800 mx-auto my-2"></div>
                <span className="text-slate-500 block text-[9px]">Isolation Forest AI (Python API)</span>
              </div>
              <div className="p-3 bg-slate-930 border border-slate-800 rounded-md">
                <span className="text-purple-400 font-bold block mb-1">[PERSISTENCE LAYER]</span>
                <span className="text-slate-400 block text-[10px]">Primary PostgreSQL (Relational) + InfluxDB (Time Series Telemetry)</span>
                <div className="h-4 w-0.5 bg-slate-800 mx-auto my-2"></div>
                <span className="text-slate-500 block text-[9px]">Redis Caching / Auditing</span>
              </div>
            </div>

            <div className="border border-slate-800/60 rounded p-4 bg-slate-900/20 mt-4 space-y-2">
              <h4 className="text-slate-200 font-bold">Data Flow Sequence & Automatic Emergency Automation:</h4>
              <p className="text-[11px] text-slate-400">
                1. <strong>Sensing:</strong> Physical ESP32 microcontrollers continuously convert analog gas molecules (LPG/CO) to PPM levels.
              </p>
              <p className="text-[11px] text-slate-400">
                2. <strong>Evaluation:</strong> Streamed results are mapped to NestJS Node backend. Python Isolation Forest engine correlates CNG/CO logs to check for anomalous behavior (ignoring standard ambient kitchen cooker ignition spikes).
              </p>
              <p className="text-[11px] text-slate-400">
                3. <strong>Alert & Action:</strong> Upon CRITICAL threshold violations (&gt; 1000 ppm LPG), the backend triggers a sub-millisecond MQTT signal to the Smart Gas Valve Relay to shut off, sounds the physical alarm, and routes high-priority emergency SMS/call API webhooks via Twilio, notifying fire dispatchers immediately.
              </p>
            </div>
          </div>
        )}

        {/* TAB 2: DB ERD */}
        {activeTab === "erd" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-emerald-400 font-bold">Relational Database Entity Relationship Diagram (PostgreSQL Schema)</span>
              <span className="text-slate-500 text-[10px]">Engine: PostgreSQL v16</span>
            </div>
            
            <div className="font-mono text-[10px] text-slate-400 bg-slate-950 p-4 border border-slate-900 rounded overflow-x-auto whitespace-pre">
              {`+-----------------+       +-------------------+       +-----------------+
|  organizations  | 1   M |     buildings     | 1   M |      rooms      |
+-----------------+ ----> +-------------------+ ----> +-----------------+
| id (PK, UUID)   |       | id (PK, UUID)     |       | id (PK, UUID)   |
| name (VARCHAR)  |       | organization_id   |       | floor_id (FK)   |
| type (VARCHAR)  |       | name (VARCHAR)    |       | name (VARCHAR)  |
| location (TEXT) |       | risk_rating (ENUM)|       +-----------------+
+-----------------+       +-------------------+                | 1
        | 1                         | 1                        |
        |                           |                          | M
        | M                         | M                        v
+-----------------+       +-------------------+       +-----------------+
|  subscriptions  |       |      devices      | <---- |     sensors     |
+-----------------+       +-------------------+ 1     +-----------------+
| id (PK)         |       | id (PK, UUID)     |       | id (PK)         |
| organization_id |       | room_id (FK)      |       | device_id (FK)  |
| status (VARCHAR)|       | status (VARCHAR)  |       | type (VARCHAR)  |
| tier (VARCHAR)  |       | battery_lvl (INT) |       | currentPpm (INT)|
+-----------------+       | valve_locked (BOL)|       +-----------------+
                          +-------------------+                | 1
                                    | 1                        |
                                    |                          | M
                                    v M                        v
                          +-------------------+       +-----------------+
                          |      alerts       | <---- | sensor_readings |
                          +-------------------+       +-----------------+
                          | id (PK)           |       | id (PK)         |
                          | device_id (FK)    |       | sensor_id (FK)  |
                          | level (VARCHAR)   |       | ppmValue (INT)  |
                          | status (VARCHAR)  |       | timestamp (TS)  |
                          +-------------------+       +-----------------+`}
            </div>

            <div className="border border-slate-800/60 rounded p-4 bg-slate-900/20 space-y-2 text-[11px]">
              <h4 className="text-slate-200 font-bold">Key Architectural Indices:</h4>
              <p className="text-slate-400">
                • <strong>Audit Ledger (audit_logs):</strong> Stores immutable tracking files of all operations, login tokens, configuration modifications, and remote relay valve shutdowns.
              </p>
              <p className="text-slate-400">
                • <strong>Time Series Scale (sensor_readings):</strong> Optimized hyper-table structure ready, tracking high-density historical logs of LPG/Methane level trends.
              </p>
            </div>
          </div>
        )}

        {/* TAB 3: API STATS */}
        {activeTab === "api" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-emerald-400 font-bold">RESTful API Specs (OpenAPI v3.0 / Swagger Compatible)</span>
              <span className="text-red-400">🔒 JWT Authentication Protected</span>
            </div>

            <div className="space-y-4 text-xs font-mono">
              <div className="p-3 bg-slate-900/40 rounded border border-slate-800">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="px-2 py-0.5 bg-blue-500/20 text-blue-300 font-bold rounded text-[9px]">GET</span>
                  <span className="text-slate-200 font-medium">/api/initial-state</span>
                </div>
                <p className="text-slate-400 text-[10px] mb-1">Fetches full organizational building hierarchies, current live sensor calibrations, list of active gas leaks, and contacts.</p>
                <p className="text-[10px] text-slate-500 font-mono">Returns: JSON payload conforming to Nepal core SaaS database model.</p>
              </div>

              <div className="p-3 bg-slate-900/40 rounded border border-slate-800">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-300 font-bold rounded text-[9px]">POST</span>
                  <span className="text-slate-200 font-medium">/api/simulate-leak</span>
                </div>
                <p className="text-slate-400 text-[10px] mb-1">Force triggers or clears gas anomalies on selected LPG cylinders. Spikes MQ-2 values vertically, testing emergency alert integrations.</p>
                <p className="text-[10px] text-slate-500 font-mono">Body: {"{ \"isCritical\": boolean }"}</p>
              </div>

              <div className="p-3 bg-slate-900/40 rounded border border-slate-800">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="px-2 py-0.5 bg-yellow-500/20 text-yellow-300 font-bold rounded text-[9px]">POST</span>
                  <span className="text-slate-200 font-medium">/api/ai/diagnose</span>
                </div>
                <p className="text-slate-400 text-[10px] mb-1">Proxies current micro-telemetry readings through server-side <strong>Gemini 3.5 Flash</strong> to forecast leaks, determine risk scoring, and parse fire-brigade action rules.</p>
                <p className="text-[10px] text-slate-500 font-mono">Payload: {"{ \"deviceId\": string, \"ppmValue\": number, \"location\": string }"}</p>
              </div>

              <div className="p-3 bg-slate-900/40 rounded border border-slate-800">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="px-2 py-0.5 bg-purple-500/20 text-purple-300 font-bold rounded text-[9px]">POST</span>
                  <span className="text-slate-200 font-medium">/api/devices/toggle-valve</span>
                </div>
                <p className="text-slate-400 text-[10px] mb-1">Sends manual override MQTT message to close or release smart electronic solenoid gas valve.</p>
                <p className="text-[10px] text-slate-500 font-mono">Body: {"{ \"deviceId\": string, \"valveLocked\": boolean }"}</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: DOCKER CONFIG */}
        {activeTab === "docker" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-emerald-400 font-bold">Standard Multi-Stage Enterprise Dockerfile Config</span>
              <button
                onClick={() => handleCopy(codeSnippets.docker)}
                className="flex items-center gap-1.5 px-3 py-1 bg-slate-800 text-slate-300 rounded hover:bg-slate-700 transition"
              >
                <Copy className="h-3 w-3" /> {copied ? "Copied!" : "Copy Code"}
              </button>
            </div>
            <pre className="p-4 bg-slate-900/50 rounded border border-slate-800 overflow-x-auto text-[11px] text-slate-300 font-mono">
              {codeSnippets.docker}
            </pre>
          </div>
        )}

        {/* TAB 5: KUBERNETES */}
        {activeTab === "k8s" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-emerald-400 font-bold">Deployment & Cluster Service YAML manifest</span>
              <button
                onClick={() => handleCopy(codeSnippets.k8s)}
                className="flex items-center gap-1.5 px-3 py-1 bg-slate-800 text-slate-300 rounded hover:bg-slate-700 transition"
              >
                <Copy className="h-3 w-3" /> {copied ? "Copied!" : "Copy Code"}
              </button>
            </div>
            <pre className="p-4 bg-slate-900/50 rounded border border-slate-800 overflow-x-auto text-[11px] text-slate-300 font-mono">
              {codeSnippets.k8s}
            </pre>
          </div>
        )}

        {/* TAB 6: CI/CD PIPELINE */}
        {activeTab === "cicd" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-emerald-400 font-bold">GitHub Actions YAML Production CI/CD Pipeline Flow</span>
              <button
                onClick={() => handleCopy(codeSnippets.cicd)}
                className="flex items-center gap-1.5 px-3 py-1 bg-slate-800 text-slate-300 rounded hover:bg-slate-700 transition"
              >
                <Copy className="h-3 w-3" /> {copied ? "Copied!" : "Copy Code"}
              </button>
            </div>
            <pre className="p-4 bg-slate-900/50 rounded border border-slate-800 overflow-x-auto text-[11px] text-slate-300 font-mono">
              {codeSnippets.cicd}
            </pre>
          </div>
        )}

        {/* TAB 7: DEPLOYMENT GUIDE */}
        {activeTab === "deploy" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-emerald-400 font-bold">Production Deployment Guide: Google Cloud Run & Secret manager</span>
              <button
                onClick={() => handleCopy(codeSnippets.deploy)}
                className="flex items-center gap-1.5 px-3 py-1 bg-slate-800 text-slate-300 rounded hover:bg-slate-700 transition"
              >
                <Copy className="h-3 w-3" /> {copied ? "Copied!" : "Copy Code"}
              </button>
            </div>
            <pre className="p-4 bg-slate-900/50 rounded border border-slate-800 overflow-x-auto text-[11px] text-slate-300 font-mono text-emerald-300">
              {codeSnippets.deploy}
            </pre>
          </div>
        )}

      </div>
    </div>
  );
}
