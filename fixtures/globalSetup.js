import { appendFrameworkLog } from '../utilities/logger.js';

export default async function globalSetup(config) {
  await appendFrameworkLog('info', 'Global setup started', {
    projects: config.projects.map((project) => project.name)
  });
}
