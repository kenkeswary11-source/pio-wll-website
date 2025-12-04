// Use serveo.net - No password required
const { spawn } = require('child_process');
const fs = require('fs');

console.log('Starting tunnel via serveo.net...');
console.log('This will create a public URL without password protection.\n');

// Use SSH to create tunnel via serveo
const ssh = spawn('ssh', [
    '-o', 'StrictHostKeyChecking=no',
    '-o', 'UserKnownHostsFile=/dev/null',
    '-R', '80:localhost:3000',
    'serveo.net'
], {
    stdio: ['ignore', 'pipe', 'pipe']
});

let output = '';

ssh.stdout.on('data', (data) => {
    const text = data.toString();
    output += text;
    process.stdout.write(text);
    
    // Look for the URL in the output
    const urlMatch = text.match(/https?:\/\/[^\s]+/);
    if (urlMatch) {
        const url = urlMatch[0];
        fs.writeFileSync('PUBLIC_URL.txt', url);
        console.log('\n========================================');
        console.log('✅ URL SAVED TO: PUBLIC_URL.txt');
        console.log('========================================\n');
    }
});

ssh.stderr.on('data', (data) => {
    process.stderr.write(data);
});

ssh.on('close', (code) => {
    console.log(`\nTunnel closed with code ${code}`);
});

// Handle Ctrl+C
process.on('SIGINT', () => {
    ssh.kill();
    process.exit();
});

