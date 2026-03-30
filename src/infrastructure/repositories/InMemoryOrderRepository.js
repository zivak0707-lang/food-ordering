const IOrderRepository = require("../../application/ports/IOrderRepository");

/**
 * Адаптер — реалізація порту IOrderRepository.
 * Зберігає замовлення в пам'яті.
 */
class InMemoryOrderRepository extends IOrderRepository {
  constructor() {
    super();
    this.orders = new Map();
  }

  async save(order) {
    this.orders.set(order.id, order);
    return order;
  }

  async findById(id) {
    return this.orders.get(id) || null;
  }
}

module.exports = InMemoryOrderRepository;
