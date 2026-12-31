import { execSync } from 'child_process';

async function buildAction(): Promise<void> {
  try {
    execSync('npm run build', { stdio: 'inherit' });

    console.log('Action built successfully');
  } catch (error) {
    console.error('Build failed:', error);
    process.exit(1);
  }
}

buildAction();
