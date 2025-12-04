// Get Public Tunnel URL
const localtunnel = require('localtunnel');

(async () => {
    try {
        console.log('========================================');
        console.log('Starting Public Tunnel...');
        console.log('========================================');
        console.log('');
        
        const tunnel = await localtunnel({ port: 3000 });
        
        console.log('✅ TUNNEL CREATED SUCCESSFULLY!');
        console.log('');
        console.log('========================================');
        console.log('YOUR PUBLIC URL:');
        console.log('========================================');
        console.log('');
        console.log(tunnel.url);
        console.log('');
        console.log('========================================');
        console.log('Share this URL with your client!');
        console.log('========================================');
        console.log('');
        console.log('Press Ctrl+C to stop the tunnel');
        console.log('');
        
        // Save URL to file
        const fs = require('fs');
        fs.writeFileSync('PUBLIC_URL.txt', tunnel.url);
        console.log('URL saved to: PUBLIC_URL.txt');
        console.log('');
        
        // Keep tunnel open
        tunnel.on('close', () => {
            console.log('Tunnel closed');
        });
        
    } catch (error) {
        console.error('Error creating tunnel:', error.message);
        process.exit(1);
    }
})();

