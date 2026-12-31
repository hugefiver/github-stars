"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const child_process_1 = require("child_process");
async function buildAction() {
    try {
        (0, child_process_1.execSync)('npm run build', { stdio: 'inherit' });
        console.log('Action built successfully');
    }
    catch (error) {
        console.error('Build failed:', error);
        process.exit(1);
    }
}
buildAction();
