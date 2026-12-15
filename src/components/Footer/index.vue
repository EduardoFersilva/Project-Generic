<template>
  <footer class="footer">
    <div class="footer__wrap">
      <a href="#inicio" class="footer__logo" aria-label="Celly Beauty – início">
        <span class="footer__logo-script">Celly</span>
        <span class="footer__logo-sub">BEAUTY</span>
      </a>

      <p class="footer__contact">
        <a
            class="footer__link"
            :href="instagramUrl"
            target="_blank"
            rel="noopener"
        >
          @celly.beautysalon
        </a>
        <span class="footer__divider" aria-hidden="true">|</span>
        <a class="footer__phone" :href="phoneUrl">{{ phone }}</a>
      </p>

      <p class="footer__copy">
        © {{ year }} Celly Beauty. Todos os direitos reservados.
      </p>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'Footer',
  data() {
    return {
      instagramUrl: 'https://www.instagram.com/celly.beautysalon',
      phone: '(11) 97135-1043',
      phoneUrl: 'tel:+5511971351043',
      year: new Date().getFullYear()
    }
  }
}
</script>

<style src="./style.sass" scoped></style>