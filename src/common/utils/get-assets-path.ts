import path from 'node:path';

import { isDevelopment } from './startup-app';

export function getAssetsPath(): string {
    const configuredPath = process.env.FRONTEND_PATH;

    if (configuredPath) {
        return path.resolve(configuredPath);
    }

    return isDevelopment() ? path.resolve(process.cwd(), 'frontend') : '/opt/app/frontend';
}
