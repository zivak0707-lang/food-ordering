/**
 * Порт — абстракція для збереження замовлень.
 */
class IOrderRepository {
  /**
   * @param {Order} order
   * @returns {Promise<Order>}
   */
  async save(order) {
    throw new Error("Not implemented");
  }

  /**
   * @param {string} id
   * @returns {Promise<Order | null>}
   */
  async findById(id) {
    throw new Error("Not implemented");
  }
}

module.exports = IOrderRepository;
