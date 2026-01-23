const https = require('https');

// CONFIGURATION
// Replace these with your actual values or set them as environment variables
const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || 'YOUR_BOT_TOKEN';
// FIX: Use the direct HTTPS URL of the app, not the t.me link
const MENU_BUTTON_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://atoms-pay.vercel.app';

function setChatMenuButton() {
    const data = JSON.stringify({
        menu_button: {
            type: 'web_app',
            text: 'Подписка',
            web_app: {
                url: MENU_BUTTON_URL
            }
        }
    });

    const url = `https://api.telegram.org/bot${BOT_TOKEN}/setChatMenuButton`;

    console.log('Sending request to:', url);
    console.log('Payload:', data);

    const req = https.request(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': data.length
        }
    }, (res) => {
        let responseBody = '';

        res.on('data', (chunk) => {
            responseBody += chunk;
        });

        res.on('end', () => {
            console.log('Response Status:', res.statusCode);
            console.log('Response Body:', responseBody);

            const parsed = JSON.parse(responseBody);
            if (parsed.ok) {
                console.log('\n✅ Success! The menu button has been configured.');
            } else {
                console.error('\n❌ Error:', parsed.description);
            }
        });
    });

    req.on('error', (error) => {
        console.error('Request Error:', error);
    });

    req.write(data);
    req.end();
}

if (BOT_TOKEN === 'YOUR_BOT_TOKEN') {
    console.error('❌ Please set TELEGRAM_BOT_TOKEN in the script or environment variables.');
} else {
    setChatMenuButton();
}
