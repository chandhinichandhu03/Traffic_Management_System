# 🚦 Zero Violation Point | AI Traffic Management System

A state-of-the-art, premium AI-powered traffic monitoring and violation detection platform built for hackathon excellence. The system includes real-time violation monitoring, automatic Tamil Nadu Transport Department challan generation, interactive analytics, and emergency dispatch integration.

---

## 🔐 Credentials & Access

Access the command center dashboard using the security credentials below:
* **Command Identity (Username):** `admin`
* **Security Cipher (Password):** `traffic2026`

---

## ⚡ Single-Command Startup (Run Whole Website)

Copy and run the single command below for your respective operating system to automatically change directory, install dependencies, and spin up the development server.

### 🍎 macOS & Linux (Terminal)
```bash
cd "/Users/ashokkumar/Downloads/TRAFFIC SYSTEM" && npm install && npm run dev
```

### 🪟 Windows (Command Prompt - cmd)
```cmd
cd "C:\Users\ashokkumar\Downloads\TRAFFIC SYSTEM" && npm install && npm run dev
```
> **Note:** If your folder path is different, replace the path inside the quotes.

### 🟦 Windows (PowerShell)
```powershell
cd "/Users/ashokkumar/Downloads/TRAFFIC SYSTEM"; npm install; npm run dev
```

---

## 🔍 Codebase & Feature Analysis

This application is built with **Vite**, **React**, **TailwindCSS**, **Framer Motion**, and **Recharts**, and is structured as follows:

1. **Dashboard & Live Monitoring (`src/components/LiveFeed.jsx` & `src/components/ViolationAlerts.jsx`)**:
   - Simulates a real-time surveillance feed with scanning lines, active HUD framing, and bottom telemetry updates.
   - Automatically populates violation feeds in real-time (every 5 seconds) showing vehicle plate numbers, violation timestamps, and geolocation.

2. **AI Image Analysis (`src/components/ImageUpload.jsx`)**:
   - Supports dragging and dropping or browsing vehicle images.
   - Emulates an advanced AI processing pipeline that detects violations (like helmet or seatbelt issues) with confidence scores.

3. **Branded Challan Generation (`src/components/ChallanGenerator.jsx`)**:
   - Implements a bilingual Tamil/English challan template customized for the **Tamil Nadu Transport Department (தமிழ்நாடு போக்குவரத்துத் துறை)**.
   - Includes real-time violation logs, fine estimation, and uses `html2canvas` / `jspdf` to convert the rendered UI into a high-fidelity downloadable PNG.

4. **Interactive Analytics (`src/components/Analytics.jsx`)**:
   - Uses `recharts` to render visual graphs showing Hourly Violation Trends, Violation Type Distributions, and Location-based Violations.

5. **Challan Management (`src/components/ChallansView.jsx`)**:
   - A tabular control center displaying all challans, enabling quick searching, status filtering (Pending, Paid, Overdue), and inspecting details.

6. **Emergency Response (`src/components/Emergency.jsx`)**:
   - A simulated response command board allowing immediate trigger/simulated calls to Emergency Services (Police, Ambulance, Fire, Traffic Control).

---

## 🛠️ Requirements & Tech Stack

* **Node.js** (v18.0.0 or higher recommended)
* **npm** (v9.0.0 or higher)
* Core framework: **React 18**
* Build tool: **Vite 4**
* Charting: **Recharts**
* UI & Icons: **Lucide React**, **Framer Motion**, and **TailwindCSS**

---

## 🔧 Troubleshooting

### 🛑 Error: "The service was stopped" (esbuild / macOS architecture mismatch)
If you run `npm run dev` and get an error saying `failed to load config` or `The service was stopped` from `esbuild`, this is because the platform-specific `esbuild` binary for macOS (`darwin-arm64`) is missing or mismatched.

#### 💡 Solution:
Run this single-line command in your terminal to force the installation/rebuild of the correct binary:
```bash
node node_modules/esbuild/install.js && npm install
```
Alternatively, perform a clean reinstall:
```bash
rm -rf node_modules package-lock.json && npm install
```
After executing either solution, run `npm run dev` again to start the website.

run code in terminal

npm install 
npm run dev

username : admin
password : traffic2026