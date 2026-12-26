// كلاس الزجاجة: تلف لوحدها وتستجيب للماوس
class Bottle3D {
  #angle = 0;
  #tilt = 0;

  constructor(stage) {
    stage.innerHTML = `<div class="bottle"><div class="cap"></div>
      <div class="face front">مسك<br>MISK</div><div class="face back"></div>
      <div class="face side right"></div><div class="face side left"></div></div>`;
    this.el = stage.firstElementChild;
    addEventListener('pointermove', e => (this.#tilt = (e.clientY / innerHeight - .5) * -20));
  }

  animate() {
    this.#angle += .5;
    this.el.style.transform = `rotateX(${this.#tilt}deg) rotateY(${this.#angle}deg)`;
    requestAnimationFrame(() => this.animate());
  }
}
