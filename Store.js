// كلاس المتجر: يربط المنتجات بالسلة بالصفحة
class Store {
  constructor(products, phone) {
    this.products = products.map(p => new Product(p));
    this.phone = phone;
    this.cart = new Cart();
  }

  $(id) { return document.getElementById(id); }

  init() {
    this.products.forEach(p =>
      this.$('grid').append(p.render(item => { this.cart.add(item); this.update(); })));
    this.$('cartBtn').onclick = () => (this.$('cart').hidden = !this.$('cart').hidden);
    this.$('order').onclick = () => this.order();
    this.update();
  }

  update() {
    this.$('count').textContent = this.cart.count;
    this.$('total').textContent = this.cart.total;
    this.$('items').replaceChildren(...this.cart.rows.map(({ product, qty }) => {
      const li = document.createElement('li');
      li.innerHTML = `<span>${product.name} × ${qty}</span><button>حذف</button>`;
      li.querySelector('button').onclick = () => { this.cart.remove(product.id); this.update(); };
      return li;
    }));
  }

  order() {
    if (!this.cart.count) return;
    const lines = this.cart.rows.map(r => `${r.product.name} × ${r.qty}`).join('\n');
    const msg = `طلب جديد:\n${lines}\nالإجمالي: ${this.cart.total} ج.م`;
    open(`https://wa.me/${this.phone}?text=${encodeURIComponent(msg)}`);
  }
}
