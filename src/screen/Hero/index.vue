<template>
  <section id="inicio" class="hero">
    <svg class="hero__leaves" viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <symbol id="hero-leaf" viewBox="0 -70 150 120">
          <path d="M0 0C30-40 90-60 140-40 120 10 60 40 0 0Z" />
        </symbol>
      </defs>
      <use
          v-for="leaf in leaves"
          :key="leaf.id"
          href="#hero-leaf"
          :x="leaf.x"
          :y="leaf.y"
          :width="leaf.w"
          :height="leaf.h"
          :class="['hero__leaf', `hero__leaf--${leaf.id}`]"
          :transform="leaf.transform"
      />
    </svg>

    <div class="hero__inner">
      <h1 class="hero__logo">
        <span class="hero__logo-script">Celly</span>
        <span class="hero__logo-sub">BEAUTY</span>
      </h1>

      <p class="hero__text">
        Pacotes de pé e mão, cabelos e unhas em um só lugar. Cor, corte, tratamento e estética.
      </p>

      <div class="hero__actions">
        <a class="hero__btn hero__btn--gold" :href="whatsappUrl" target="_blank" rel="noopener">
          Agendar no WhatsApp
        </a>
        <a class="hero__btn hero__btn--ghost" href="#servicos" @click="goToServices">Ver serviços</a>
      </div>

      <p class="hero__rating">
        <span class="hero__stars" aria-hidden="true">★★★★★</span>
        Nota {{ rating }} no Google, com {{ reviews }} avaliações
      </p>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Hero',
  data() {
    return {
      whatsapp: '5511948852290',
      rating: '4,9',
      reviews: 112,
      leaves: [
        { id: 1, x: 40, y: 360, w: 330, h: 264, transform: 'rotate(-18 200 480)' },
        { id: 2, x: 250, y: 150, w: 300, h: 240, transform: 'rotate(35 400 270)' },
        { id: 3, x: 10, y: 90, w: 220, h: 176, transform: 'rotate(-60 120 180)' },
        { id: 4, x: 330, y: 420, w: 240, h: 192, transform: 'rotate(70 450 516)' }
      ]
    }
  },
  computed: {
    whatsappUrl() {
      const msg = 'Olá! Gostaria de agendar um horário na Celly Beauty.'
      return `https://wa.me/${this.whatsapp}?text=${encodeURIComponent(msg)}`
    }
  },
  methods: {
    // Rola até o topo da seção de serviços, logo abaixo do header fixo
    goToServices(event) {
      const target = document.querySelector('#servicos')
      if (!target) return
      event.preventDefault()
      const header = document.querySelector('.header')
      const offset = header ? header.offsetHeight : 0
      const top = target.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' })
    }
  }
}
</script>

<style src="./style.sass" scoped></style>