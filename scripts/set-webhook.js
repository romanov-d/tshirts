const https = require('https');
const crypto = require('crypto');

// CONFIGURATION
const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || 'YOUR_BOT_TOKEN_HERE';
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'YOUR_APP_URL_HERE';
const SECRET_TOKEN = process.env.TELEGRAM_BOT_SECRET || crypto.randomBytes(32).toString('hex');

const WEBHOOK_URL = `${APP_URL}/api/bot`.replace('https://https://', 'https://'); // Fix potential double https from Vercel env

console.log('--- Telegram Webhook Setup ---');
console.log('Bot Token:', BOT_TOKEN.slice(0, 5) + '...');
console.log('App URL:', APP_URL);
console.log('Target Webhook:', WEBHOOK_URL);
console.log('Secret Token:', SECRET_TOKEN);
console.log('------------------------------\n');

if (!process.env.TELEGRAM_BOT_SECRET) {
    console.log('⚠️  TELEGRAM_BOT_SECRET is not set in your environment.');
    console.log('   I generated a random one for this run: ' + SECRET_TOKEN);
    console.log('   Please add this to your .env file!\n');
}

if (!WEBHOOK_URL.startsWith('https://')) {
    console.error('❌ Error: Webhook URL must be HTTPS.');
    // process.exit(1);
}

function setWebhook() {
    const url = `https://api.telegram.org/bot${BOT_TOKEN}/setWebhook?url=${WEBHOOK_URL}&secret_token=${SECRET_TOKEN}`;

    console.log(`Sending request to Telegram...`);

    https.get(url, (res) => {
        let data = '';
        res.on('data', (chunk) => data += chunk);
        res.on('end', () => {
            try {
                const result = JSON.parse(data);
                console.log('\nResponse from Telegram:');
                console.log(JSON.stringify(result, null, 2));

                if (result.ok) {
                    console.log('\n✅ Success! Webhook set with Secret Token verification.');
                } else {
                    console.error('\n❌ Failed to set webhook.');
                }
            } catch (e) {
                console.error('Error parsing response:', data);
            }
        });
    }).on('error', (e) => {
        console.error('Network error:', e);
    });
}

if (BOT_TOKEN === 'YOUR_BOT_TOKEN_HERE') {
    console.error('❌ Please set TELEGRAM_BOT_TOKEN in .env or script.');
} else {
    setWebhook();
}
