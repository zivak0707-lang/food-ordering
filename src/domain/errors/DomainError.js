class DomainError extends Error {
  constructor(message) {
    super(message);
    this.name = "DomainError";
  }
}

class MenuItemNotFoundError extends DomainError {
  constructor(menuItemId) {
    super(`Позицію меню з ID "${menuItemId}" не знайдено`);
    this.name = "MenuItemNotFoundError";
  }
}

class MenuItemUnavailableError extends DomainError {
  constructor(menuItemName) {
    super(`Страва "${menuItemName}" наразі недоступна`);
    this.name = "MenuItemUnavailableError";
  }
}

class OrderItemCountError extends DomainError {
  constructor(message) {
    super(message);
    this.name = "OrderItemCountError";
  }
}

class EmptyOrderError extends DomainError {
  constructor() {
    super("Замовлення не може бути порожнім");
    this.name = "EmptyOrderError";
  }
}

module.exports = {
  DomainError,
  MenuItemNotFoundError,
  MenuItemUnavailableError,
  OrderItemCountError,
  EmptyOrderError,
};
