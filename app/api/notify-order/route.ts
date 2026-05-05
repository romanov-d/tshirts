import { NextResponse } from 'next/server';

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const ADMIN_CHAT_ID = process.env.ADMIN_CHAT_ID || '370144165';

export async function POST(req: Request) {
    if (!BOT_TOKEN) {
        return NextResponse.json({ error: 'Bot token not configured' }, { status: 500 });
    }

    try {
        const { order, product, color, size, slogan } = await req.json();

        const message = `
👕 <b>НОВЫЙ ЗАКАЗ НА ФУТБОЛКУ!</b>

🆔 <b>ID:</b> <code>${order.id}</code>
📦 <b>Модель:</b> ${product.name}
🎨 <b>Цвет:</b> ${color}
📏 <b>Размер:</b> ${size}
✍️ <b>Слоган:</b> <i>"${slogan}"</i>
💰 <b>Сумма:</b> ${order.price.toLocaleString()} ₽
📅 <b>Дата:</b> ${order.date}

<i>Приступайте к подготовке печати!</i>
`;

        const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                chat_id: ADMIN_CHAT_ID,
                text: message,
                parse_mode: 'HTML',
            }),
        });

        const data = await response.json();

        if (!data.ok) {
            console.error('Telegram API Error:', data);
            return NextResponse.json({ error: 'Failed to send notification' }, { status: 500 });
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Notification Error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
