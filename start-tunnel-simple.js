const localtunnel = require('localtunnel');
const fs = require('fs');

console.log('Starting tunnel...\n');

localtunnel({ 
    port: 3000,
    subdomain: 'pio-wll-' + Math.random().toString(36).substring(7)
})
    .then(tunnel => {
        const url = tunnel.url;
        console.log('\n========================================');
        console.log('✅ YOUR PUBLIC URL:');
        console.log('========================================\n');
        console.log(url);
        console.log('\n========================================');
        console.log('Share this URL with your client!');
        console.log('========================================\n');
        
        // Save to file
        fs.writeFileSync('PUBLIC_URL.txt', url);
        console.log('URL saved to PUBLIC_URL.txt\n');
        console.log('Keep this window open to keep the tunnel active.');
        console.log('Press Ctrl+C to stop.\n');
        
        // Keep process alive
        process.on('SIGINT', () => {
            tunnel.close();
            process.exit();
        });
    })
    .catch(err => {
        console.error('Error:', err.message);
        process.exit(1);
    });

