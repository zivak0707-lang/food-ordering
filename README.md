# Food Order System — Hexagonal Architecture

## Опис use case

Клієнт створює замовлення страв із меню. Система:
1. Перевіряє, що замовлення не порожнє
2. Перевіряє, що кожна страва існує в меню
3. Перевіряє, що кожна страва наразі доступна
4. Підраховує загальну вартість замовлення
5. Зберігає та повертає підтверджене замовлення

## Обрана архітектура

**Hexagonal Architecture (Ports & Adapters)**

## Обґрунтування вибору

Hexagonal Architecture обрана тому, що:
- є чіткий **зовнішній актор** (клієнт через HTTP)
- є **зовнішні ресурси** (сховище меню та замовлень)
- бізнес-логіка (перевірка доступності, підрахунок суми) не повинна знати ані про HTTP, ані про те, де зберігаються дані
- архітектура дозволяє легко замінити in-memory сховище на реальну БД без жодних змін у домені або use case

## Структура проєкту

```
food-ordering/
├── src/
│   ├── domain/                        # Внутрішнє ядро — бізнес-логіка
│   │   ├── entities/
│   │   │   ├── MenuItem.js            # Сутність позиції меню
│   │   │   └── Order.js              # Сутність замовлення + OrderItem
│   │   └── errors/
│   │       └── DomainError.js        # Доменні помилки
│   │
│   ├── application/                   # Сценарії використання + порти
│   │   ├── ports/
│   │   │   ├── IMenuRepository.js    # Порт: абстракція доступу до меню
│   │   │   └── IOrderRepository.js   # Порт: абстракція збереження замовлень
│   │   └── use-cases/
│   │       └── CreateOrder.js        # Use case: створення замовлення
│   │
│   ├── infrastructure/                # Адаптери — технічні реалізації
│   │   └── repositories/
│   │       ├── InMemoryMenuRepository.js   # Реалізація меню в пам'яті
│   │       └── InMemoryOrderRepository.js  # Реалізація замовлень в пам'яті
│   │
│   └── api/                           # Вхідний адаптер — HTTP
│       └── index.js                  # Express сервер + Dependency Injection
│
├── package.json
└── README.md
```

## Розподіл відповідальностей

| Шар | Розташування | Що робить |
|---|---|---|
| **Domain** | `src/domain/` | Сутності та бізнес-правила. Нічого не знає про зовнішній світ |
| **Use Case** | `src/application/use-cases/` | Оркеструє сценарій: викликає порти, застосовує правила |
| **Ports** | `src/application/ports/` | Інтерфейси (абстракції), через які use case спілкується з зовнішнім світом |
| **Adapters** | `src/infrastructure/` | Конкретні реалізації портів (in-memory, БД тощо) |
| **API Layer** | `src/api/` | Приймає HTTP запит, викликає use case, повертає відповідь |

## Де бізнес-логіка

- `MenuItem.isOrderable()` — перевірка доступності страви
- `OrderItem` constructor — перевірка кількості (≥ 1)
- `Order.totalPrice()` — підрахунок загальної вартості
- `CreateOrder.execute()` — перевірка порожнього замовлення, існування та доступності страв

## Порти та адаптери

| Порт | Адаптер |
|---|---|
| `IMenuRepository` | `InMemoryMenuRepository` |
| `IOrderRepository` | `InMemoryOrderRepository` |
| HTTP (вхідний порт) | Express у `src/api/index.js` |

## Як запустити

```bash
npm install
npm start
```

Сервер запуститься на `http://localhost:3000`

### Приклади запитів

**Переглянути меню:**
```bash
curl http://localhost:3000/menu
```

**Створити замовлення (успішно):**
```bash
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customerId": "user-42",
    "items": [
      { "menuItemId": "1", "quantity": 2 },
      { "menuItemId": "3", "quantity": 1 }
    ]
  }'
```

**Спроба замовити недоступну страву (поверне помилку):**
```bash
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customerId": "user-42",
    "items": [
      { "menuItemId": "4", "quantity": 1 }
    ]
  }'
```
