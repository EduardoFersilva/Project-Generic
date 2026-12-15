<template>
  <section id="salao" class="salon">
    <div class="salon__wrap">
      <div class="salon__intro">
        <h2 class="salon__title">Um salão para cuidar de você</h2>
        <p class="salon__lead">
          A Celly Beauty reúne cabelo, unhas, estética e make em um espaço acolhedor no coração de Pinheiros.
        </p>
      </div>

      <div class="salon__rating">
        <span class="salon__rating-number">4,9</span>
        <span class="salon__rating-stars" aria-label="5 estrelas">★★★★★</span>
        <span class="salon__rating-label">112 avaliações no Google</span>
      </div>
    </div>

    <div class="salon__work">
      <div class="salon__gallery">
        <a
            v-for="(foto, index) in fotos"
            :key="index"
            class="salon__card"
            :href="instagramUrl"
            target="_blank"
            rel="noopener"
            :aria-label="`${foto.alt} - ver no Instagram @celly.beautysalon`"
        >
          <img class="salon__image" :src="foto.src" :alt="foto.alt" loading="lazy" />
          <div v-if="foto.badge" class="salon__badge">
            <strong class="salon__badge-title">+200 publicações</strong>
            <span class="salon__badge-text">no Instagram @celly.beautysalon</span>
          </div>
        </a>
      </div>
    </div>
  </section>
</template>

<script>
import foto1 from "@/assets/images/foto1.jpg"
import foto2 from "@/assets/images/foto2.jpg"
import foto3 from "@/assets/images/foto3.jpg"

export default {
  name: "Salon",
  data() {
    return {
      instagramUrl: "https://www.instagram.com/celly.beautysalon",
      fotos: [
        { src: foto1, alt: "Unhas feitas com esmaltação nude" },
        { src: foto2, alt: "Cabelo longo com mechas douradas" },
        { src: foto3, alt: "Cabelo loiro ondulado", badge: true }
      ]
    }
  }
}
</script>

<style src="./style.sass" scoped></style>