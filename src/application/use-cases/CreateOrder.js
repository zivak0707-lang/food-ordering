const { Order, OrderItem } = require("../../domain/entities/Order");
const {
  MenuItemNotFoundError,
  MenuItemUnavailableError,
  EmptyOrderError,
} = require("../../domain/errors/DomainError");
const { randomUUID } = require("crypto");

/**
 * Use Case: Створення замовлення.
 *
 * Оркеструє бізнес-сценарій:
 * 1. Перевіряє, що замовлення не порожнє
 * 2. Для кожної позиції — шукає страву в меню
 * 3. Перевіряє доступність кожної страви
 * 4. Створює замовлення з підрахунком вартості
 * 5. Зберігає замовлення через порт
 *
 * Залежить лише від портів (абстракцій), не від конкретних реалізацій.
 */
class CreateOrder {
  /**
   * @param {IMenuRepository} menuRepository
   * @param {IOrderRepository} orderRepository
   */
  constructor(menuRepository, orderRepository) {
    this.menuRepository = menuRepository;
    this.orderRepository = orderRepository;
  }

  /**
   * @param {{ customerId: string, items: { menuItemId: string, quantity: number }[] }} input
   * @returns {Promise<OrderSummary>}
   */
  async execute({ customerId, items }) {
    // Бізнес-правило: замовлення не може бути порожнім
    if (!items || items.length === 0) {
      throw new EmptyOrderError();
    }

    const orderItems = [];

    for (const { menuItemId, quantity } of items) {
      // Бізнес-правило: страва повинна існувати в меню
      const menuItem = await this.menuRepository.findById(menuItemId);
      if (!menuItem) {
        throw new MenuItemNotFoundError(menuItemId);
      }

      // Бізнес-правило: страва повинна бути доступна
      if (!menuItem.isOrderable()) {
        throw new MenuItemUnavailableError(menuItem.name);
      }

      orderItems.push(new OrderItem({ menuItem, quantity }));
    }

    const order = new Order({
      id: randomUUID(),
      customerId,
      items: orderItems,
    });

    await this.orderRepository.save(order);

    return order.summary();
  }
}

module.exports = CreateOrder;
