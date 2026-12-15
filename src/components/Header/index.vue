<template>
  <header class="header">
    <div class="header__bar">
      <a href="#inicio" class="header__logo" aria-label="Celly Beauty – início" @click="select('', $event)">
        <!-- Para usar a imagem do logo: <img src="@/assets/images/logo.png" alt="Celly Beauty" /> -->
        <span class="header__logo-script">Celly</span>
        <span class="header__logo-sub">BEAUTY</span>
      </a>

      <nav class="header__nav" aria-label="Principal">
        <a
            v-for="link in links"
            :key="link.href"
            :href="link.href"
            class="header__link"
            :class="{ 'is-active': activeHref === link.href }"
            :aria-current="activeHref === link.href ? 'location' : null"
            @click="select(link.href, $event)"
        >
          {{ link.label }}
        </a>
      </nav>

      <a class="header__cta" :href="whatsappUrl" target="_blank" rel="noopener">Agendar</a>

      <button
          class="header__toggle"
          type="button"
          :aria-expanded="menuOpen ? 'true' : 'false'"
          aria-controls="header-menu"
          aria-label="Abrir menu"
          @click="menuOpen = !menuOpen"
      >
        <span class="header__toggle-line" :class="{ 'is-open': menuOpen }"></span>
      </button>
    </div>

    <nav id="header-menu" class="header__menu" :class="{ 'is-open': menuOpen }" aria-label="Menu mobile">
      <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          class="header__menu-link"
          :class="{ 'is-active': activeHref === link.href }"
          :aria-current="activeHref === link.href ? 'location' : null"
          @click="select(link.href, $event)"
      >
        {{ link.label }}
      </a>
    </nav>
  </header>
</template>

<script>
export default {
  name: 'Header',
  data() {
    return {
      menuOpen: false,
      activeHref: '',
      observer: null,
      locked: false,
      lockTimer: null,
      whatsapp: '5511948852290',
      links: [
        { label: 'Serviços', href: '#servicos' },
        { label: 'O salão', href: '#salao' },
        { label: 'Horários', href: '#horarios' },
        { label: 'Como chegar', href: '#contato' }
      ]
    }
  },
  mounted() {
    this.watchSections()
    window.addEventListener('scroll', this.onScroll, { passive: true })
  },
  beforeUnmount() {
    if (this.observer) this.observer.disconnect()
    window.removeEventListener('scroll', this.onScroll)
    clearTimeout(this.lockTimer)
  },
  computed: {
    whatsappUrl() {
      const msg = 'Olá! Gostaria de agendar um horário na Celly Beauty.'
      return `https://wa.me/${this.whatsapp}?text=${encodeURIComponent(msg)}`
    }
  },
  methods: {
    closeMenu() {
      this.menuOpen = false
    },
    // Clique: marca o link na hora e trava o destaque até a rolagem terminar
    select(href, event) {
      this.activeHref = href
      this.menuOpen = false
      this.locked = true
      this.unlockLater()
      this.scrollToSection(href || '#inicio', event)
    },
    // Rola até o topo da seção, logo abaixo do header fixo
    scrollToSection(hash, event) {
      const target = document.querySelector(hash)
      if (!target) return
      if (event) event.preventDefault()
      const headerHeight = this.$el.offsetHeight
      const top = hash === '#inicio'
          ? 0
          : target.getBoundingClientRect().top + window.scrollY - headerHeight
      window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' })
      history.replaceState(null, '', hash)
    },
    unlockLater() {
      clearTimeout(this.lockTimer)
      this.lockTimer = setTimeout(() => {
        this.locked = false
      }, 150)
    },
    onScroll() {
      if (this.locked) this.unlockLater()
    },
    // Marca como ativo o link da seção que está no meio da tela
    watchSections() {
      const hrefs = ['#inicio', ...this.links.map((link) => link.href)]
      this.observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting || this.locked) return
              const href = `#${entry.target.id}`
              this.activeHref = this.links.some((link) => link.href === href) ? href : ''
            })
          },
          { rootMargin: '-45% 0px -50% 0px' }
      )
      hrefs.forEach((href) => {
        const section = document.querySelector(href)
        if (section) this.observer.observe(section)
      })
    }
  }
}
</script>

<style src="./style.sass" scoped></style>