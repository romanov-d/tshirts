import { NextRequest, NextResponse } from 'next/server';

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const SECRET_TOKEN = process.env.TELEGRAM_BOT_SECRET;
const WEBAPP_URL = 'https://t.me/AtomsPayBot/pay';

// Helper to send messages to Telegram
async function sendMessage(chatId: number, text: string, keyboard?: any) {
    const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

    const body: any = {
        chat_id: chatId,
        text: text,
        parse_mode: 'HTML',
    };

    if (keyboard) {
        body.reply_markup = keyboard;
    }

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
        });
        return await response.json();
    } catch (error) {
        console.error('Error sending message:', error);
        return null;
    }
}

export async function POST(req: NextRequest) {
    // 1. Verify Secret Token
    const secretHeader = req.headers.get('x-telegram-bot-api-secret-token');
    if (SECRET_TOKEN && secretHeader !== SECRET_TOKEN) {
        console.warn('Unauthorized bot attempt: Invalid secret token');
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (!BOT_TOKEN) {
        return NextResponse.json({ error: 'TELEGRAM_BOT_TOKEN not set' }, { status: 500 });
    }

    try {
        const update = await req.json();

        // Handle Message
        if (update.message) {
            const { chat, text } = update.message;
            const chatId = chat.id;

            if (text === '/start') {
                const welcomeText = `<b>Добро пожаловать в Atoms Pay! ⚛️</b>

Здесь вы можете легко и быстро оплатить популярные зарубежные сервисы и подписки. 🌍💳

<b>💎 Доступные сервисы:</b>

🤖 <b>Искусственный интеллект:</b>
ChatGPT Plus, Claude Pro, GitHub Copilot, Gemini, Perplexity

🎨 <b>Дизайн и Креатив:</b>
Adobe Creative Cloud, Canva Pro, Figma

💼 <b>Работа и Продуктивность:</b>
Notion, ClickUp, Asana

💬 <b>Общение:</b>
Discord Nitro

🔥 <b>А также выгодные паки для креаторов!</b>

👇 <b>Нажмите кнопку ниже, чтобы открыть приложение:</b>`;

                // Inline button to open the Mini App
                await sendMessage(chatId, welcomeText, {
                    inline_keyboard: [
                        [{ text: '💎 Открыть приложение', url: WEBAPP_URL }]
                    ]
                });
            }
        }

        return NextResponse.json({ ok: true });
    } catch (error) {
        console.error('Bot error:', error);
        return NextResponse.json({ error: 'Internal error' }, { status: 500 });
    }
}
