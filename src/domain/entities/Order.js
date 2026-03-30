const { OrderItemCountError } = require("../errors/DomainError");

class OrderItem {
  constructor({ menuItem, quantity }) {
    if (quantity < 1) {
      throw new OrderItemCountError(
        `Кількість для "${menuItem.name}" має бути не менше 1`
      );
    }
    this.menuItem = menuItem;
    this.quantity = quantity;
  }

  subtotal() {
    return this.menuItem.price * this.quantity;
  }
}

class Order {
  constructor({ id, customerId, items }) {
    this.id = id;
    this.customerId = customerId;
    this.items = items; // OrderItem[]
    this.createdAt = new Date();
    this.status = "CREATED";
  }

  totalPrice() {
    return this.items.reduce((sum, item) => sum + item.subtotal(), 0);
  }

  summary() {
    return {
      orderId: this.id,
      customerId: this.customerId,
      status: this.status,
      createdAt: this.createdAt,
      items: this.items.map((i) => ({
        name: i.menuItem.name,
        quantity: i.quantity,
        subtotal: i.subtotal(),
      })),
      totalPrice: this.totalPrice(),
    };
  }
}

module.exports = { Order, OrderItem };
