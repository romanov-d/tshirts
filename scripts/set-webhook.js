const https = require('https');
const crypto = require('crypto');

// CONFIGURATION
const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

// Logic fix: Correctly prioritize NEXT_PUBLIC_APP_URL
let APP_URL = process.env.NEXT_PUBLIC_APP_URL;
if (!APP_URL && process.env.VERCEL_URL) {
    APP_URL = `https://${process.env.VERCEL_URL}`;
}

const SECRET_TOKEN = process.env.TELEGRAM_BOT_SECRET || crypto.randomBytes(32).toString('hex');

console.log('--- Telegram Webhook Setup ---');

if (!BOT_TOKEN) {
    console.error('❌ Error: TELEGRAM_BOT_TOKEN is missing.');
    console.error('👉 Check your .env file.');
    process.exit(1);
}

if (!APP_URL) {
    console.error('❌ Error: Could not determine APP URL.');
    console.error('👉 Please set NEXT_PUBLIC_APP_URL=https://your-project.vercel.app in your .env file.');
    process.exit(1);
}

// Remove trailing slash if present for consistency
if (APP_URL.endsWith('/')) {
    APP_URL = APP_URL.slice(0, -1);
}

const WEBHOOK_URL = `${APP_URL}/api/bot`;

console.log('Bot Token:', BOT_TOKEN.slice(0, 5) + '...');
console.log('App URL:', APP_URL);
console.log('Target Webhook:', WEBHOOK_URL);
console.log('Secret Token:', SECRET_TOKEN.slice(0, 5) + '...');
console.log('------------------------------\n');

if (!process.env.TELEGRAM_BOT_SECRET) {
    console.log('⚠️  TELEGRAM_BOT_SECRET is not set in your environment.');
    console.log('   I generated a random one for this run: ' + SECRET_TOKEN);
    console.log('   Please add this to your .env file!\n');
}

if (!WEBHOOK_URL.startsWith('https://')) {
    console.error('❌ Error: Webhook URL must be HTTPS. Got: ' + WEBHOOK_URL);
    process.exit(1);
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

setWebhook();
