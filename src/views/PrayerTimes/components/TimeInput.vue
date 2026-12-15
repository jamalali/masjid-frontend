<template>
  <span v-if="readonly">{{ time }}</span>
  <div v-else class="d-flex">
    <select :value="selectedHour" @change="handleHoursChange">
      <option v-for="hour in hours" :key="hour" class="text-right">
        {{ hour }}
      </option>
    </select>
    <span>:</span>
    <select :value="selectedMinutes" @change="handleMinutesChange">
      <option v-for="minute in minutes" :key="minute">
        {{ minute }}
      </option>
    </select>
  </div>
</template>

<script>
  export default {
    props: {
      modelValue: String,
      readonly: Boolean
    },
    emits: ['update'],
    data () {
      return {
        selectedHour: '12',
        selectedMinutes: '00'
      }
    },
    watch: {
      modelValue(value) {
        this.time = value
      }
    },
    computed: {
      time: {
        get() {
          return `${this.selectedHour}:${this.selectedMinutes}`
        },
        set(value) {
          const timeParts = value.split(':')
          this.selectedHour = timeParts[0]
          this.selectedMinutes = timeParts[1]
        }
      },
      hours() {
        const hours = []
        const num = 12

        for (let i = 1; i <= num; i++) {
          hours.push(i)
        }

        return hours
      },
      minutes() {
        const minutes = []
        const num = 60

        for (let i = 0; i < num; i++) {
          minutes.push(i.toString().padStart(2, '0'))
        }

        return minutes
      }
    },
    methods: {
      handleHoursChange(e) {
        this.selectedHour = e.target.value
        this.setTime()
      },
      handleMinutesChange(e) {
        this.selectedMinutes = e.target.value
        this.setTime()
      },
      setTime() {
        const time = `${this.selectedHour}:${this.selectedMinutes}`
        this.$emit('update', time)
      }
    },
    mounted() {
      this.time = this.modelValue
    }
  }
</script>