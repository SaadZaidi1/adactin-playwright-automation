import { appendFrameworkLog } from '../utilities/logger.js';

export default async function globalTeardown() {
  await appendFrameworkLog('info', 'Global teardown completed');
}
