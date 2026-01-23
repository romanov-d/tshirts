const https = require('https');

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

if (!BOT_TOKEN) {
    console.error('Error: TELEGRAM_BOT_TOKEN not found.');
    process.exit(1);
}

const url = `https://api.telegram.org/bot${BOT_TOKEN}/getChatMenuButton`;

console.log('Checking menu button status...');

https.get(url, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        console.log('Response:', data);
        const parsed = JSON.parse(data);
        if (parsed.ok) {
            console.log('\nCurrent Config:', JSON.stringify(parsed.result, null, 2));
        } else {
            console.error('Error:', parsed.description);
        }
    });
}).on('error', e => console.error(e));
