const IMenuRepository = require("../../application/ports/IMenuRepository");
const MenuItem = require("../../domain/entities/MenuItem");

/**
 * Адаптер — реалізація порту IMenuRepository.
 * Зберігає меню в пам'яті. Можна замінити на БД без змін у бізнес-логіці.
 */
class InMemoryMenuRepository extends IMenuRepository {
  constructor() {
    super();
    // Тестові дані меню
    this.items = [
      new MenuItem({ id: "1", name: "Маргарита", price: 180, category: "Піца", isAvailable: true }),
      new MenuItem({ id: "2", name: "Пепероні", price: 220, category: "Піца", isAvailable: true }),
      new MenuItem({ id: "3", name: "Цезар", price: 150, category: "Салат", isAvailable: true }),
      new MenuItem({ id: "4", name: "Борщ", price: 120, category: "Суп", isAvailable: false }),
      new MenuItem({ id: "5", name: "Тірамісу", price: 95, category: "Десерт", isAvailable: true }),
    ];
  }

  async findById(id) {
    return this.items.find((item) => item.id === id) || null;
  }

  async findAll() {
    return this.items;
  }
}

module.exports = InMemoryMenuRepository;
