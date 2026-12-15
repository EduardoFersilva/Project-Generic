<template>
  <section id="servicos" class="schedule">
    <div class="schedule__wrap">
      <div class="schedule__intro">
        <h2 class="schedule__title">Escolha o que quer fazer e agende pelo WhatsApp</h2>
        <p class="schedule__lead">
          Marque os serviços que você quer. Abrimos o WhatsApp do salão com a mensagem pronta, é só enviar.
        </p>

        <div class="schedule__visual">
          <img class="schedule__image" :src="salao" alt="Interior do salão Celly Beauty" />
        </div>
      </div>

      <div class="schedule__card">
        <div class="schedule__group" role="group" aria-labelledby="schedule-services-label">
          <span id="schedule-services-label" class="schedule__label">Serviços</span>
          <div class="schedule__chips">
            <button
                v-for="service in services"
                :key="service"
                type="button"
                class="schedule__chip"
                :aria-pressed="isSelected(service) ? 'true' : 'false'"
                @click="toggle(service)"
            >
              {{ service }}
            </button>
          </div>
        </div>

        <div class="schedule__group">
          <label class="schedule__label" for="schedule-name">Seu nome</label>
          <input
              id="schedule-name"
              v-model.trim="name"
              class="schedule__field"
              type="text"
              placeholder="Como podemos te chamar?"
              autocomplete="given-name"
          />
        </div>

        <div class="schedule__group">
          <label class="schedule__label" for="schedule-period">Melhor período</label>
          <div ref="select" class="schedule__select" :class="{ 'is-open': periodOpen }">
            <button
                id="schedule-period"
                type="button"
                class="schedule__select-trigger"
                aria-haspopup="listbox"
                aria-controls="schedule-period-list"
                :aria-expanded="periodOpen ? 'true' : 'false'"
                :aria-activedescendant="periodOpen ? `schedule-period-option-${activeIndex}` : null"
                @click="togglePeriod"
                @keydown="onPeriodKey"
            >
              <span>{{ period }}</span>
              <svg class="schedule__chevron" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                <path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>

            <ul v-show="periodOpen" id="schedule-period-list" class="schedule__options" role="listbox" aria-labelledby="schedule-period">
              <li
                  v-for="(option, index) in periods"
                  :id="`schedule-period-option-${index}`"
                  :key="option"
                  class="schedule__option"
                  :class="{ 'is-active': index === activeIndex, 'is-selected': option === period }"
                  role="option"
                  :aria-selected="option === period ? 'true' : 'false'"
                  @click="selectPeriod(option)"
                  @mousemove="activeIndex = index"
              >
                <span>{{ option }}</span>
                <svg v-if="option === period" class="schedule__check" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                  <path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </li>
            </ul>
          </div>
        </div>

        <div class="schedule__actions">
          <a
              class="schedule__submit"
              :href="whatsappUrl"
              target="_blank"
              rel="noopener"
          >
            Agendar pelo WhatsApp
          </a>
          <p class="schedule__note">Você vai para o WhatsApp do salão com a mensagem já pronta.</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import salao from "@/assets/images/salao-2.jpg"

export default {
  name: "Schedule",
  data() {
    return {
      salao,
      whatsapp: "5511948852290",
      services: [
        "Corte de cabelo",
        "Coloração",
        "Manicure",
        "Pedicure",
        "Estética",
        "Maquiagem"
      ],
      periods: ["Manhã (9h às 12h)", "Tarde (12h às 18h)", "Tanto faz"],
      selected: [],
      name: "",
      periodMessages: ["Prefiro de manhã.", "Prefiro à tarde.", "Qualquer período fica bom para mim."],
      period: "Manhã (9h às 12h)",
      periodOpen: false,
      activeIndex: 0
    }
  },
  mounted() {
    document.addEventListener("click", this.closeOnOutside)
  },
  beforeUnmount() {
    document.removeEventListener("click", this.closeOnOutside)
  },
  beforeDestroy() {
    document.removeEventListener("click", this.closeOnOutside)
  },
  computed: {
    message() {
      const greeting = this.name
          ? `Oi, Celly! Tudo bem? Aqui é o(a) ${this.name}.`
          : "Oi, Celly! Tudo bem?"
      const request = this.selected.length
          ? `Gostaria de agendar um horário para ${this.servicesText}.`
          : "Gostaria de agendar um horário."
      const period = this.periodMessages[this.periods.indexOf(this.period)]
      return [greeting, request, period, "Vocês têm algum horário disponível?"].join("\n")
    },
    servicesText() {
      const list = this.selected.map((item) => item.toUpperCase())
      if (list.length < 2) return list.join("")
      return `${list.slice(0, -1).join(", ")} e ${list[list.length - 1]}`
    },
    whatsappUrl() {
      return `https://wa.me/${this.whatsapp}?text=${encodeURIComponent(this.message)}`
    }
  },
  methods: {
    togglePeriod() {
      this.periodOpen = !this.periodOpen
      if (this.periodOpen) this.activeIndex = Math.max(this.periods.indexOf(this.period), 0)
    },
    selectPeriod(option) {
      this.period = option
      this.periodOpen = false
    },
    closeOnOutside(event) {
      const select = this.$refs.select
      if (select && !select.contains(event.target)) this.periodOpen = false
    },
    onPeriodKey(event) {
      const last = this.periods.length - 1
      switch (event.key) {
        case "ArrowDown":
          event.preventDefault()
          if (!this.periodOpen) return this.togglePeriod()
          this.activeIndex = Math.min(this.activeIndex + 1, last)
          break
        case "ArrowUp":
          event.preventDefault()
          if (!this.periodOpen) return this.togglePeriod()
          this.activeIndex = Math.max(this.activeIndex - 1, 0)
          break
        case "Enter":
        case " ":
          if (this.periodOpen) {
            event.preventDefault()
            this.selectPeriod(this.periods[this.activeIndex])
          }
          break
        case "Escape":
        case "Tab":
          this.periodOpen = false
          break
      }
    },
    isSelected(service) {
      return this.selected.includes(service)
    },
    toggle(service) {
      this.selected = this.isSelected(service)
          ? this.selected.filter((item) => item !== service)
          : [...this.selected, service]
    }
  }
}
</script>

<style src="./style.sass" scoped></style>