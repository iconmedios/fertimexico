
# Instalación

## Dependencias de producción

```bash
npm install animejs astro colorjs.io swiper @types/swiper
npm install astro-compressor@latest astro-robots@latest
```

## Dependencias de desarrollo

```bash
npm install @types/animejs @types/node @unocss/preset-wind4 tsx unocss --save-dev
```

## Actualizar dependencias

```bash
npm install @types/animejs@latest @types/node@latest @unocss/preset-wind4@latest tsx@latest unocss@latest -D
npm install animejs@latest astro@latest colorjs.io@latest swiper@latest
```

# Estilos con UnoCSS y preset Tailwind

UnoCSS con `presetWind()` reemplaza Tailwind CSS, manteniendo las utilidades y convenciones conocidas (como `flex`, `items-center`, `bg-blue-500`). Esto facilita la transición del equipo y permite aprovechar shortcuts y patrones dinámicos para un código más limpio y mantenible.

El objetivo es combinar la familiaridad de Tailwind con la flexibilidad y optimización de UnoCSS, logrando un sistema de estilos consistente y fácil de mantener.

# Swiper Slider

```astro
---
import SwiperCarousel from '@components/SwiperCarousel.astro';
---

<!-- Carrusel con opciones por defecto -->
<SwiperCarousel id="carousel1">
    <div class="swiper-slide"><span>Slide 1</span></div>
    <div class="swiper-slide"><span>Slide 2</span></div>
    <div class="swiper-slide"><span>Slide 3</span></div>
</SwiperCarousel>

<!-- Carrusel con opciones personalizadas -->
<SwiperCarousel
    id="carousel2"
    options={{
        slidesPerView: 2,
        spaceBetween: 20,
        loop: false,
        autoplay: { delay: 3000 },
    }}
>
    <div class="swiper-slide"><span>Item A</span></div>
    <div class="swiper-slide"><span>Item B</span></div>
    <div class="swiper-slide"><span>Item C</span></div>
    <div class="swiper-slide"><span>Item D</span></div>
</SwiperCarousel>
```