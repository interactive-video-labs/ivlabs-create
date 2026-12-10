import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

export const { version: CLI_VERSION } = require('../../package.json');