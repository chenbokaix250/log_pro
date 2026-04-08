// Android logcat format: MM-DD HH:MM:SS.mmm PID TID LEVEL TAG: Message
// Levels: V (Verbose), D (Debug), I (Info), W (Warning), E (Error), F (Fatal)

const issues = {
  ANR: [
    'E ActivityManager: ANR in {package}',
    'E ActivityManager: Reason: executing service {service}',
    'E ActivityManager: CPU usage: {cpu}',
    'W ActivityManager: ANR detected for {package}',
  ],
  PowerManagerService: [
    'E PowerManagerService: Power manager crashed',
    'W PowerManagerService: Display off timeout failed',
    'E PowerManagerService: WakeLock held too long: {wl}',
    'W PowerManagerService: Battery drain detected',
    'I PowerManagerService: Screen state changed: {state}',
  ],
  DisplayPowerController: [
    'W DisplayPowerController: Screen brightness adjustment failed',
    'E DisplayPowerController: Display ON timeout exceeded',
    'I DisplayPowerController: Screen turned {state}',
    'W DisplayPowerController: Auto-brightness sensor error',
  ],
  PMS: [
    'E PMS: Package manager service crashed',
    'W PMS: Package install failed: {package}',
    'E PMS: Permission denied for {package}',
    'W PMS: Package {package} not found',
  ],
  CPMS: [
    'E CPMS: Car power management service error',
    'W CPMS: Vehicle power state transition failed',
    'E CPMS: Battery temperature warning: {temp}',
    'W CPMS: Power mode change blocked',
    'I CPMS: Vehicle power state: {state}',
  ],
  general: [
    'I SystemServer: System server started',
    'D AndroidRuntime: Shutting down VM',
    'I BootReceiver: Boot completed',
    'W PackageManager: Unknown package: {package}',
    'I ActivityManager: Displayed {package}/{activity}: +{time}',
    'D NetworkPolicy: Network policy updated',
    'I WindowManager: Window {window} added',
  ]
};

const packages = ['com.android.systemui', 'com.android.settings', 'com.example.app', 'com.car.launcher', 'com.vehicle.service'];
const services = ['LocationService', 'PowerService', 'AudioService', 'SensorService'];
const states = ['ON', 'OFF', 'DIM', 'BRIGHT'];
const temps = ['45C', '50C', '55C', '60C'];

function randomChoice(arr: string[]): string {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateTimestamp(baseHour: number): string {
  const month = '04';
  const day = '08';
  const hour = baseHour + Math.floor(Math.random() * 4);
  const min = Math.floor(Math.random() * 60);
  const sec = Math.floor(Math.random() * 60);
  const ms = Math.floor(Math.random() * 1000);
  return `${month}-${day} ${hour.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}.${ms.toString().padStart(3, '0')}`;
}

function generatePidTid(): { pid: string, tid: string } {
  const pid = (1000 + Math.floor(Math.random() * 9000)).toString();
  const tid = pid; // Simple: TID same as PID
  return { pid, tid };
}

function formatMessage(template: string): string {
  return template
    .replace('{package}', randomChoice(packages))
    .replace('{service}', randomChoice(services))
    .replace('{state}', randomChoice(states))
    .replace('{temp}', randomChoice(temps))
    .replace('{wl}', `WakeLock_${Math.floor(Math.random() * 100)}`)
    .replace('{cpu}', `${Math.floor(Math.random() * 100)}%`)
    .replace('{activity}', randomChoice(['MainActivity', 'SettingsActivity', 'ServiceActivity']))
    .replace('{time}', `${Math.floor(Math.random() * 5000)}ms`)
    .replace('{window}', `Window_${Math.floor(Math.random() * 1000)}`);
}

function generateLogLine(baseHour: number): string {
  const { pid, tid } = generatePidTid();
  const timestamp = generateTimestamp(baseHour);

  // Decide issue type distribution
  const issueTypes = Object.keys(issues);
  const weights = [10, 15, 15, 15, 15, 20]; // More general logs

  const totalWeight = weights.reduce((a, b) => a + b, 0);
  let random = Math.floor(Math.random() * totalWeight);
  let selectedIndex = 0;

  for (let i = 0; i < weights.length; i++) {
    random -= weights[i];
    if (random < 0) {
      selectedIndex = i;
      break;
    }
  }

  const issueType = issueTypes[selectedIndex];
  const templates = issues[issueType as keyof typeof issues];
  const template = randomChoice(templates);

  return `${timestamp}  ${pid}  ${tid} ${formatMessage(template)}`;
}

function generateLogFile(vehicleId: string, issueProfile: string[]): string {
  const baseHour = Math.floor(Math.random() * 12) + 8; // 8am to 8pm
  const lines: string[] = [];
  const lineCount = 10000 + Math.floor(Math.random() * 50000); // 10k-60k lines

  // Add header
  lines.push(`// Android Framework Log - Vehicle ${vehicleId}`);
  lines.push(`// Generated: 2026-04-08`);
  lines.push(`// Issue Profile: ${issueProfile.join(', ')}`);
  lines.push('');

  // Generate log lines with issue injection
  for (let i = 0; i < lineCount; i++) {
    lines.push(generateLogLine(baseHour));
  }

  // Inject specific issues based on profile
  const injectionCount = 50 + Math.floor(Math.random() * 150);

  for (const issueType of issueProfile) {
    if (issueType === 'ANR') {
      for (let i = 0; i < injectionCount; i++) {
        const pos = Math.floor(Math.random() * lines.length);
        const { pid, tid } = generatePidTid();
        const timestamp = generateTimestamp(baseHour);
        lines.splice(pos, 0, `${timestamp}  ${pid}  ${tid} E ActivityManager: ANR in ${randomChoice(packages)}`);
      }
    } else if (issueType === 'DisplayPowerController') {
      for (let i = 0; i < injectionCount; i++) {
        const pos = Math.floor(Math.random() * lines.length);
        const { pid, tid } = generatePidTid();
        const timestamp = generateTimestamp(baseHour);
        lines.splice(pos, 0, `${timestamp}  ${pid}  ${tid} W DisplayPowerController: Screen state transition error: ${randomChoice(states)}`);
      }
    } else if (issueType === 'PMS') {
      for (let i = 0; i < injectionCount; i++) {
        const pos = Math.floor(Math.random() * lines.length);
        const { pid, tid } = generatePidTid();
        const timestamp = generateTimestamp(baseHour);
        lines.splice(pos, 0, `${timestamp}  ${pid}  ${tid} E PMS: Package manager error: ${randomChoice(packages)}`);
      }
    } else if (issueType === 'CPMS') {
      for (let i = 0; i < injectionCount; i++) {
        const pos = Math.floor(Math.random() * lines.length);
        const { pid, tid } = generatePidTid();
        const timestamp = generateTimestamp(baseHour);
        lines.splice(pos, 0, `${timestamp}  ${pid}  ${tid} E CPMS: Vehicle power management failed`);
      }
    }
  }

  return lines.join('\n');
}

// Issue profiles for each vehicle
const profiles: Record<string, string[]> = {
  'V001': ['ANR', 'DisplayPowerController', 'PMS', 'CPMS'],
  'V002': ['ANR', 'DisplayPowerController', 'PMS'],
  'V003': ['DisplayPowerController', 'CPMS'],
  'V004': ['ANR', 'PMS'],
  'V005': ['PMS', 'CPMS'],
  'V006': ['ANR', 'DisplayPowerController'],
  'V007': ['DisplayPowerController', 'PMS', 'CPMS'],
  'V008': ['ANR'],
  'V009': ['CPMS'],
  'V010': ['ANR', 'DisplayPowerController', 'CPMS'],
  'V011': ['PMS', 'DisplayPowerController'],
  'V012': ['ANR', 'PMS', 'CPMS'],
  'V013': ['DisplayPowerController'],
  'V014': ['ANR', 'PMS'],
  'V015': ['PMS', 'CPMS', 'DisplayPowerController'],
};

// Generate logs directory
const fs = require('fs');
const path = require('path');
const logsDir = path.join(__dirname, '..', 'tmp', 'logs');

fs.mkdirSync(logsDir, { recursive: true });

// Generate 15 log files
for (const [vehicleId, profile] of Object.entries(profiles)) {
  const content = generateLogFile(vehicleId, profile);
  const filename = `vehicle_${vehicleId}.log`;
  fs.writeFileSync(path.join(logsDir, filename), content);
  console.log(`Generated ${filename} (${content.split('\n').length} lines, issues: ${profile.join(', ')})`);
}

console.log('\nAll 15 log files generated successfully in tmp/logs/');