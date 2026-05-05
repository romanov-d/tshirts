# Инструкция: Реализация полного экрана и безопасных отступов

В данном документе описано, как в нашем Mini App реализован полноэкранный режим и обработка отступов (Safe Areas), чтобы интерфейс не перекрывался системными элементами и выглядел нативно.

## 1. Конфигурация Viewport (Next.js)

**Файл:** `app/layout.tsx`

Мы используем специальные настройки `viewport` в метаданных, чтобы приложение занимало 100% экрана и "подлезало" под системные бары (челку и индикатор ""домой"").

```typescript
export const metadata: Metadata = {
  // ...
  viewport: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover",
};
```

*   `viewport-fit=cover`: Ключевой параметр. Он говорит браузеру растянуть контент на весь экран, включая области под вырезом (notch) и системной кнопкой снизу.
*   `user-scalable=no`: Запрещает пользователю масштабировать интерфейс щипком.

## 2. Инициализация Telegram WebApp (Full Screen)

**Файл:** `components/TelegramProvider.tsx`

При загрузке приложения мы используем Telegram SDK для активации полноэкранного режима.

```typescript
// ...
import("@twa-dev/sdk").then((WebApp) => {
  const app = WebApp.default;
  app.ready();

  // 1. Растягиваем окно на максимальную высоту
  app.expand();

  // 2. Отключаем вертикальные свайпы (чтобы не было "прыжков" при скролле)
  app.isVerticalSwipesEnabled = false;

  // 3. Запрашиваем нативный полноэкранный режим (если доступен)
  try {
    // @ts-ignore
    if (app.requestFullscreen) {
      app.requestFullscreen();
    }
  } catch (e) { console.error(e); }

  // 4. Красим шапку и фон в черный, чтобы сливалось с интерфейсом
  app.setHeaderColor('#000000');
  app.setBackgroundColor('#000000');
});
// ...
```

## 3. Обработка безопасных зон (Safe Areas) в CSS

Чтобы контент не наезжал на "челку" сверху или полоску "домой" снизу, мы используем CSS-переменные `env(safe-area-inset-...)`.

**Файл:** `app/globals.css`

Мы создали глобальный класс `.safe-area-content`, который можно вешать на контейнеры с основным контентом.

```css
/* Global class for safe content area */
.safe-area-content {
  /* Используем max(), чтобы гарантировать минимальный отступ, 
     даже если устройство не имеет вырезов.
     env(safe-area-inset-top/bottom) - это системные значения. */
  
  /* Отступ сверху: минимум 100px ИЛИ системный отступ (если он больше) */
  padding-top: max(100px, env(safe-area-inset-top));
  
  /* Отступ снизу: минимум 120px ИЛИ системный отступ (если он больше) */
  padding-bottom: max(120px, env(safe-area-inset-bottom));
}
```

## 4. Позиционирование нижней навигации

**Файл:** `components/Navigation.tsx`

Нижнее плавающее меню позиционируется абсолютно, но с учетом безопасной зоны снизу, чтобы не прилипать к краю экрана на iPhone.

```tsx
<div className="fixed bottom-[calc(2rem+env(safe-area-inset-bottom))] ...">
  {/* ... */}
</div>
```

*   `bottom-[calc(2rem+env(safe-area-inset-bottom))]`: Это Tailwind-класс. Он означает: "Отступи от низа экрана 2rem (32px) + размер безопасной зоны (env safe-area-inset-bottom)".

## 5. Глобальные стили фона

**Файл:** `app/globals.css`

Чтобы не было белых полос при "резиновом" скролле, мы красим `html` и `body` в черный.

```css
html {
  background-color: #000000;
}

body {
  background-color: #000000;
  min-height: 100vh;
  /* ... */
}
```

---

## Резюме: Как использовать

1.  **Для основного контента:** Оберните контент страницы в `div` или `main` с классом `safe-area-content` (или добавьте эти паддинги вручную), чтобы он не уходил под шапку или меню.
2.  **Для фиксированных элементов (например, кнопок снизу):** Всегда добавляйте `env(safe-area-inset-bottom)` к значению `bottom`.
    *   Пример Tailwind: `bottom-[env(safe-area-inset-bottom)]` или `pb-[env(safe-area-inset-bottom)]`.
3.  **Не меняйте** `viewport` в `layout.tsx`, это сломает полноэкранность.
