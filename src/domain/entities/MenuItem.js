class MenuItem {
  constructor({ id, name, price, category, isAvailable }) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.category = category;
    this.isAvailable = isAvailable;
  }

  isOrderable() {
    return this.isAvailable === true;
  }
}

module.exports = MenuItem;
