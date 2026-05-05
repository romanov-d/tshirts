export type Category = "Все" | "Oversize" | "Classic" | "Premium";

export interface Product {
    id: string;
    name: string;
    description: string;
    image: string;
    price: number;
    category: Category;
    colors: string[];
    sizes: string[];
    isOversize?: boolean;
    isOutOfStock?: boolean;
}

export const products: Product[] = [
    {
        id: "oversize-heavy",
        name: "Oversize Heavy",
        description: "Плотный хлопок, свободный крой. Модель рассчитана на увеличенную посадку.",
        image: "/tshirts/oversize_heavy.png",
        price: 3500,
        category: "Oversize",
        colors: ["Черный", "Белый", "Бежевый"],
        sizes: ["S", "M", "L", "XL", "XXL"],
        isOversize: true,
    },
    {
        id: "classic-fit",
        name: "Classic Fit",
        description: "Стандартный крой, мягкий хлопок. Идеально для повседневной носки.",
        image: "/tshirts/classic_fit.png",
        price: 2500,
        category: "Classic",
        colors: ["Белый", "Черный", "Темно-синий"],
        sizes: ["S", "M", "L", "XL", "XXL"],
    },
    {
        id: "premium-cotton",
        name: "Premium Cotton",
        description: "Премиальный хлопок с шелковистой текстурой. Высокое качество печати.",
        image: "/tshirts/premium_cotton.png",
        price: 4500,
        category: "Premium",
        colors: ["Серый", "Белый", "Зеленый"],
        sizes: ["S", "M", "L", "XL", "XXL"],
    },
];

export const slogans = [
    "Just Print It",
    "Creative Mind",
    "Event 2026",
    "Future is Now",
    "Code & Coffee",
    "Stay Hungry",
    "Make It Simple",
    "Think Different"
];

export const categories: Category[] = ["Все", "Oversize", "Classic", "Premium"];

