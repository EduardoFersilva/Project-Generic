<template>
  <section id="horarios" class="hours">
    <div class="hours__wrap">
      <div class="hours__intro">
        <h2 class="hours__title">Horário de funcionamento</h2>
        <p class="hours__lead">
          Atendemos de terça a sábado. Para garantir seu horário, agende pelo WhatsApp.
        </p>
        <img
            class="hours__photo"
            :src="fachada"
            alt="Fachada do salão"
            loading="lazy"
        />
      </div>

      <div class="hours__card">
        <p class="hours__card-head">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
          Terça a sábado, das {{ openHour }}h às {{ closeHour }}h
        </p>

        <table class="hours__table">
          <caption class="hours__sr">Horários de atendimento</caption>
          <tbody>
          <tr
              v-for="item in days"
              :key="item.index"
              class="hours__row"
              :class="{ 'is-closed': !item.open, 'is-today': item.index === today }"
          >
            <th scope="row" class="hours__day">
              <div class="hours__day-wrap">
                <span>{{ item.label }}</span>
                <span v-if="item.index === today" class="hours__tag">hoje</span>
              </div>
            </th>
            <td class="hours__time">{{ item.open ? timeText : "Fechado" }}</td>
          </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<script>
import fachada from "@/assets/images/fachada.jpg"

export default {
  name: "Hours",
  data() {
    return {
      fachada,
      openHour: 9,
      closeHour: 18,
      now: new Date(),
      timer: null,
      days: [
        { index: 0, label: "Domingo", open: false },
        { index: 1, label: "Segunda-feira", open: false },
        { index: 2, label: "Terça-feira", open: true },
        { index: 3, label: "Quarta-feira", open: true },
        { index: 4, label: "Quinta-feira", open: true },
        { index: 5, label: "Sexta-feira", open: true },
        { index: 6, label: "Sábado", open: true }
      ]
    }
  },
  computed: {
    today() {
      return this.now.getDay()
    },
    timeText() {
      const pad = (hour) => String(hour).padStart(2, "0")
      return `${pad(this.openHour)}:00 – ${pad(this.closeHour)}:00`
    }
  },
  mounted() {
    this.timer = setInterval(() => {
      this.now = new Date()
    }, 60000)
  },
  beforeUnmount() {
    clearInterval(this.timer)
  },
  beforeDestroy() {
    clearInterval(this.timer)
  }
}
</script>

<style src="./style.sass" scoped></style>