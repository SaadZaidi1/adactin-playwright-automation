import { appendFile, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const LOG_DIRECTORY = path.resolve('logs');
const FRAMEWORK_LOG = path.join(LOG_DIRECTORY, 'framework.log');

function serializeDetails(details) {
  if (details === undefined) return '';
  if (details instanceof Error) return ` ${details.stack || details.message}`;
  return ` ${typeof details === 'string' ? details : JSON.stringify(details)}`;
}

export async function appendFrameworkLog(level, message, details) {
  await mkdir(LOG_DIRECTORY, { recursive: true });
  const entry = `${new Date().toISOString()} [${level.toUpperCase()}] ${message}${serializeDetails(details)}\n`;
  await appendFile(FRAMEWORK_LOG, entry, 'utf8');
}

export class TestLogger {
  constructor(testInfo) {
    this.testInfo = testInfo;
    this.entries = [];
  }

  log(level, message, details) {
    const entry = `${new Date().toISOString()} [${level.toUpperCase()}] ${message}${serializeDetails(details)}`;
    this.entries.push(entry);
    console.log(entry);
  }

  info(message, details) { this.log('info', message, details); }
  warn(message, details) { this.log('warn', message, details); }
  error(message, details) { this.log('error', message, details); }

  async attach() {
    const body = `${this.entries.join('\n')}\n`;
    const outputPath = this.testInfo.outputPath('execution.log');
    await writeFile(outputPath, body, 'utf8');
    await this.testInfo.attach('Execution Log', {
      body: Buffer.from(body),
      contentType: 'text/plain'
    });
    await appendFrameworkLog('test', this.testInfo.title, {
      status: this.testInfo.status,
      expectedStatus: this.testInfo.expectedStatus
    });
  }
}
