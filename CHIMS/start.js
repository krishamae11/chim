const {
  spawn
} = require('child_process');
const path = require('path');
const root = __dirname;
const children = [['server', 'run', 'dev'], ['client', 'run', 'dev']].map(([dir, ...args]) => spawn('npm', ['--prefix', path.join(root, dir), ...args], {
  stdio: 'inherit',
  shell: process.platform === 'win32'
}));
function stop() {
  children.forEach(c => c.kill());
  process.exit();
}
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
