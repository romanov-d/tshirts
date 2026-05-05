const https = require('https');

// CONFIGURATION
const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://atoms-pay.vercel.app';
const TARGET_CHAT_ID = '370144165'; // The user causing the issue

if (!BOT_TOKEN) {
    console.error('Error: TELEGRAM_BOT_TOKEN not found.');
    process.exit(1);
}

function setMenuButtonForUser() {
    const data = JSON.stringify({
        chat_id: TARGET_CHAT_ID,
        menu_button: {
            type: "web_app",
            text: "Подписка",
            web_app: {
                url: APP_URL
            }
        }
    });

    const options = {
        hostname: 'api.telegram.org',
        path: `/bot${BOT_TOKEN}/setChatMenuButton`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': data.length
        }
    };

    const req = https.request(options, (res) => {
        let responseBody = '';
        res.on('data', (chunk) => {
            responseBody += chunk;
        });
        res.on('end', () => {
            console.log(`Response Status: ${res.statusCode}`);
            console.log(`Response Body: ${responseBody}`);

            const result = JSON.parse(responseBody);
            if (result.ok) {
                console.log('\n✅ Success! Menu button forced for user ' + TARGET_CHAT_ID);
            } else {
                console.error('\n❌ Error:', result.description);
            }
        });
    });

    req.on('error', (error) => {
        console.error('Error sending request:', error);
    });

    console.log(`Forcing menu button for user ${TARGET_CHAT_ID} to ${APP_URL}...`);
    req.write(data);
    req.end();
}

setMenuButtonForUser();
