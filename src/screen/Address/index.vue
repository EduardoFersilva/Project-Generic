<template>
  <section id="contato" class="address">
    <div class="address__wrap">
      <div class="address__info">
        <h2 class="address__title">Como chegar</h2>
        <p class="address__lead">
          Passe no salão ou fale com a gente. Atendemos de terça a sábado, em Pinheiros.
        </p>

        <ul class="address__card">
          <li v-for="item in items" :key="item.id" class="address__item">
            <span class="address__icon">
              <i :class="['pi', item.icon]" aria-hidden="true"></i>
            </span>
            <div class="address__item-body">
              <span class="address__label">{{ item.label }}</span>
              <a
                  v-if="item.href"
                  class="address__value"
                  :href="item.href"
                  :target="item.external ? '_blank' : null"
                  :rel="item.external ? 'noopener' : null"
              >
                {{ item.value }}
              </a>
              <span v-else class="address__value">{{ item.value }}</span>
            </div>
          </li>
        </ul>
      </div>

      <iframe
          class="address__map"
          :src="mapsEmbedUrl"
          title="Mapa da Celly Beauty"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  </section>
</template>

<script>
export default {
  name: "Address",
  data() {
    return {
      name: "Celly Beauty",
      street: "R. Fernão Dias, 40 - Pinheiros, São Paulo - SP, 05427-000",
      hoursText: "Terça a sábado, das 9h às 18h",
      whatsapp: "5511971351043",
      phoneLabel: "(11) 97135-1043",
      instagramHandle: "@celly.beautysalon",
      instagramUrl: "https://www.instagram.com/celly.beautysalon/"
    }
  },
  computed: {
    mapsQuery() {
      return encodeURIComponent(`${this.name}, ${this.street}`)
    },
    mapsEmbedUrl() {
      return `https://www.google.com/maps?q=${this.mapsQuery}&output=embed`
    },
    mapsUrl() {
      return `https://www.google.com/maps/search/?api=1&query=${this.mapsQuery}`
    },
    items() {
      return [
        {
          id: "address",
          label: "Endereço",
          value: this.street,
          href: this.mapsUrl,
          external: true,
          icon: "pi-map-marker"
        },
        {
          id: "hours",
          label: "Horário",
          value: this.hoursText,
          icon: "pi-clock"
        },
        {
          id: "phone",
          label: "Telefone",
          value: this.phoneLabel,
          href: `tel:+${this.whatsapp}`,
          icon: "pi-phone"
        },
        {
          id: "instagram",
          label: "Instagram",
          value: this.instagramHandle,
          href: this.instagramUrl,
          external: true,
          icon: "pi-instagram"
        }
      ]
    }
  }
}
</script>

<style src="./style.sass" scoped></style>