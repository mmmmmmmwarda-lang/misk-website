// كلاس السلة: البيانات خاصة (#) ولا تتعدل إلا بالدوال
class Cart {
  #items = new Map();

  add(product) {
    const row = this.#items.get(product.id) ?? { product, qty: 0 };
    row.qty++;
    this.#items.set(product.id, row);
  }
  remove(id) { this.#items.delete(id); }

  get rows()  { return [...this.#items.values()]; }
  get count() { return this.rows.reduce((s, r) => s + r.qty, 0); }
  get total() { return this.rows.reduce((s, r) => s + r.qty * r.product.price, 0); }
}
