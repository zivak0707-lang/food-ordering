/**
 * Порт — абстракція для доступу до меню.
 * Бізнес-логіка залежить від цього інтерфейсу,
 * а не від конкретної реалізації (БД, пам'ять, API тощо).
 */
class IMenuRepository {
  /**
   * @param {string} id
   * @returns {Promise<MenuItem | null>}
   */
  async findById(id) {
    throw new Error("Not implemented");
  }

  /**
   * @returns {Promise<MenuItem[]>}
   */
  async findAll() {
    throw new Error("Not implemented");
  }
}

module.exports = IMenuRepository;
