const express = require("express");
const CreateOrder = require("../application/use-cases/CreateOrder");
const InMemoryMenuRepository = require("../infrastructure/repositories/InMemoryMenuRepository");
const InMemoryOrderRepository = require("../infrastructure/repositories/InMemoryOrderRepository");
const { DomainError } = require("../domain/errors/DomainError");

/**
 * API шар — адаптер для HTTP.
 * Відповідає лише за:
 * - прийом HTTP запиту
 * - виклик use case
 * - повернення HTTP відповіді
 *
 * Не містить жодної бізнес-логіки.
 */

const app = express();
app.use(express.json());

// Dependency Injection — збираємо все разом тут
const menuRepository = new InMemoryMenuRepository();
const orderRepository = new InMemoryOrderRepository();
const createOrder = new CreateOrder(menuRepository, orderRepository);

// GET /menu — показати доступне меню
app.get("/menu", async (req, res) => {
  const items = await menuRepository.findAll();
  res.json(
    items.map((i) => ({
      id: i.id,
      name: i.name,
      price: i.price,
      category: i.category,
      isAvailable: i.isAvailable,
    }))
  );
});

// POST /orders — створити замовлення
app.post("/orders", async (req, res) => {
  try {
    const { customerId, items } = req.body;
    const result = await createOrder.execute({ customerId, items });
    res.status(201).json(result);
  } catch (error) {
    if (error instanceof DomainError) {
      return res.status(422).json({ error: error.name, message: error.message });
    }
    console.error(error);
    res.status(500).json({ error: "InternalError", message: "Щось пішло не так" });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`\n🍕 Food Ordering API запущено на http://localhost:${PORT}`);
  console.log(`   GET  /menu    — переглянути меню`);
  console.log(`   POST /orders  — створити замовлення\n`);
});
