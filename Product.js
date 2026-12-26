// كلاس المنتج: بياناته وشكل الكارت
class Product {
  constructor(data) { Object.assign(this, data); }

  render(onAdd) {
    const el = document.createElement('article');
    el.className = 'card';
    el.innerHTML = `<div class="mini" style="background:${this.color}"></div>
      <h3>${this.name}</h3><p>${this.note}</p><b>${this.price} ج.م</b>
      <button>أضف للسلة</button>`;
    el.querySelector('button').onclick = () => onAdd(this);
    this.tilt(el);
    return el;
  }

  tilt(el) { // ميل 3D مع الماوس
    el.onpointermove = e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 18}deg)`;
    };
    el.onpointerleave = () => (el.style.transform = '');
  }
}
