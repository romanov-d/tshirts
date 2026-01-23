export type Category = "Все" | "AI" | "Дизайн" | "Работа" | "Общение";

export interface Service {
    id: string;
    name: string;
    description: string;
    icon: string;
    price?: string;
    category: Category;
    tags?: string[];
    isBundle?: boolean;
    ordersCount?: number;
}

export const services: Service[] = [
    // Special Packs
    {
        id: "creator-pack",
        name: "Пак Креатора",
        description: "Midjourney, ChatGPT, Adobe Creative Cloud.",
        icon: "Layers",
        category: "Работа",
        tags: ["Выгодно"],
        isBundle: true,
        ordersCount: 124,
    },

    // AI Services
    {
        id: "chatgpt-plus",
        name: "ChatGPT Plus",
        description: "Доступ к GPT-4, быстрая генерация.",
        icon: "Bot",
        category: "AI",
        tags: ["Популярно"],
        ordersCount: 87,
    },
    {
        id: "claude",
        name: "Claude Pro",
        description: "Anthropic AI с расширенными возможностями.",
        icon: "Bot",
        category: "AI",
        ordersCount: 43,
    },
    {
        id: "copilot",
        name: "GitHub Copilot",
        description: "AI ассистент для программирования.",
        icon: "Bot",
        category: "AI",
        ordersCount: 62,
    },
    {
        id: "gemini",
        name: "Gemini Advanced",
        description: "Google AI с мультимодальностью.",
        icon: "Bot",
        category: "AI",
        ordersCount: 31,
    },
    {
        id: "grok",
        name: "Grok",
        description: "AI от X (Twitter) с реальным временем.",
        icon: "Bot",
        category: "AI",
        tags: ["Новинка"],
        ordersCount: 18,
    },
    {
        id: "perplexity",
        name: "Perplexity Pro",
        description: "AI поиск с источниками.",
        icon: "Bot",
        category: "AI",
        ordersCount: 25,
    },

    // Design & Creative
    {
        id: "adobe",
        name: "Adobe Creative Cloud",
        description: "Полный набор инструментов для креатива.",
        icon: "Image",
        category: "Дизайн",
        ordersCount: 54,
    },
    {
        id: "canva",
        name: "Canva Pro",
        description: "Простой дизайн для всех.",
        icon: "Image",
        category: "Дизайн",
        ordersCount: 92,
    },
    {
        id: "figma",
        name: "Figma Professional",
        description: "Совместный дизайн интерфейсов.",
        icon: "Figma",
        category: "Дизайн",
        ordersCount: 71,
    },

    // Productivity & Work
    {
        id: "notion",
        name: "Notion Plus",
        description: "Безлимитные блоки и загрузка файлов.",
        icon: "FileText",
        category: "Работа",
        ordersCount: 78,
    },
    {
        id: "clickup",
        name: "ClickUp Unlimited",
        description: "Управление задачами и проектами.",
        icon: "FileText",
        category: "Работа",
        ordersCount: 36,
    },
    {
        id: "asana",
        name: "Asana Premium",
        description: "Система управления работой команды.",
        icon: "FileText",
        category: "Работа",
        ordersCount: 29,
    },

    // Communication & Dev
    {
        id: "discord",
        name: "Discord Nitro",
        description: "Премиум возможности для общения.",
        icon: "MessageCircle",
        category: "Общение",
        ordersCount: 95,
    },
    {
        id: "supabase",
        name: "Supabase Pro",
        description: "Backend as a Service для разработки.",
        icon: "Shield",
        category: "Работа",
        ordersCount: 14,
    },
];

export const categories: Category[] = ["Все", "AI", "Дизайн", "Работа", "Общение"];
