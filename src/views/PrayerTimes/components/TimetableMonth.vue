<template>
  <v-btn v-if="!readonly" @click="saveTimes" text="Save" />
  <v-data-table density="compact" height="300px" fixed-header>
      <thead>
        <tr>
          <th
            v-for="header in headers"
            :key="header.key"
            :class="header.class"
            v-html="header.title"
          />
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="row in tableRowData"
          :key="row.name + row.number + props.year"
          :class="row.name"
        >
          <td>
            {{ row.name }}
          </td>
          <td class="text-center">
            {{ row.number }}
          </td>
          <td class="text-center">
            {{ row.hijriNumber }}
          </td>
          <td class="text-center">
            <TimeInput
              :readonly="readonly"
              v-model="times[row.number]['fajr']"
              @update="(time) => handleTimeUpdated(time, row.number, 'fajr')"
            />
          </td>
          <td class="text-center">
            <TimeInput
              :readonly="readonly"
              v-model="times[row.number]['fajrJamaaah']"
              @update="(time) => handleTimeUpdated(time, row.number, 'fajrJamaaah')"
            />
          </td>
          <td class="text-center">
            <TimeInput
              :readonly="readonly"
              v-model="times[row.number]['sunrise']"
              @update="(time) => handleTimeUpdated(time, row.number, 'sunrise')"
            />
          </td>
          <td class="text-center">
            <TimeInput
              :readonly="readonly"
              v-model="times[row.number]['dhuhr']"
              @update="(time) => handleTimeUpdated(time, row.number, 'dhuhr')"
            />
          </td>
          <td class="text-center">
            <TimeInput
              :readonly="readonly"
              v-model="times[row.number]['dhuhrJamaaah']"
              @update="(time) => handleTimeUpdated(time, row.number, 'dhuhrJamaaah')"
            />
          </td>
          <td class="text-center">
            <TimeInput
              :readonly="readonly"
              v-model="times[row.number]['asr']"
              @update="(time) => handleTimeUpdated(time, row.number, 'asr')"
            />
          </td>
          <td class="text-center">
            <TimeInput
              :readonly="readonly"
              v-model="times[row.number]['asrJamaaah']"
              @update="(time) => handleTimeUpdated(time, row.number, 'asrJamaaah')"
            />
          </td>
          <td class="text-center">
            <TimeInput
              :readonly="readonly"
              v-model="times[row.number]['maghrib']"
              @update="(time) => handleTimeUpdated(time, row.number, 'maghrib')"
            />
          </td>
          <td class="text-center">
            <TimeInput
              :readonly="readonly"
              v-model="times[row.number]['isha']"
              @update="(time) => handleTimeUpdated(time, row.number, 'isha')"
            />
          </td>
          <td class="text-right">
            <TimeInput
              :readonly="readonly"
              v-model="times[row.number]['ishaJamaaah']"
              @update="(time) => handleTimeUpdated(time, row.number, 'ishaJamaaah')"
            />
          </td>
        </tr>
      </tbody>
  </v-data-table>
</template>

<script setup>
  import { ref, watch, computed, onMounted } from 'vue'
  import debounce from 'lodash.debounce'
  import TimeInput from './TimeInput'
  import axios from 'axios'
  import { getMonthName } from '@/helpers/timetables'

  const props = defineProps({
    month: Number, // 1-12
    year: [String, Number],
    data: Object,
    readonly: Boolean
  })

  let times = ref({})
  let thisHijriMonth = ref(null)
  let nextHijriMonth = ref(null)
  let tableRowData = ref([])

  const daysOfTheWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  watch(() => props.month, () => {
    if (props.year != null) buildTableRowData()
  })

  watch(() => props.year, debounce(() => {
    if (props.month != null) buildTableRowData()
  }, 500))

  const headers = computed(() => {
    let headers = []
          
    headers.push({
      title: 'Day',
      class: 'text-left',
      key: 'day'
    })
    headers.push({
      title: currentMonthName.value,
      class: 'text-center',
      key: 'month'
    })
    headers.push({
      title: hijriMonthRange.value,
      class: 'text-center',
      key: 'hijrahMonth'
    })
    headers.push({
      title: 'Fajr',
      class: 'text-center',
      key: 'fajr'
    })
    headers.push({
      title: 'Fajr Jamaa\'ah',
      class: 'text-center',
      key: 'fajrJamaaah'
    })
    headers.push({
      title: 'Sunrise',
      class: 'text-center',
      key: 'sunrise'
    })
    headers.push({
      title: 'Dhuhr',
      class: 'text-center',
      key: 'dhuhr'
    })
    headers.push({
      title: 'Dhuhr Jamaa\'ah / Jumu\'ah',
      class: 'text-center',
      key: 'dhuhrJamaaah'
    })
    headers.push({
      title: 'Asr',
      class: 'text-center',
      key: 'asr'
    })
    headers.push({
      title: 'Asar Jamaa\'ah',
      class: 'text-center',
      key: 'asrJamaaah'
    })
    headers.push({
      title: 'Maghrib Adhaan',
      class: 'text-center',
      key: 'maghrib'
    })
    headers.push({
      title: '\'Isha',
      class: 'text-center',
      key: 'isha'
    })
    headers.push({
      title: '\'Isha Jamaa\'ah',
      class: 'text-right',
      key: 'ishaJamaaah'
    })

    return headers
  })

  const currentMonthName = computed(() => {
    return (props.month != null) ? getMonthName(props.month) : ''
  })

  const hijriMonthRange = computed(() => {
    const thisMonth = thisHijriMonth.value
    const nextMonth = nextHijriMonth.value
    let result = `<span style="white-space:nowrap;">${thisMonth}</span>`

    if (nextMonth != null)
      result += ` / <span style="white-space:nowrap;"> ${nextMonth}</span>`

    return result
  })

  function handleTimeUpdated(time, date, salah) {
    console.log([time, date, salah])
    let i = date

    while (times.value[i]) {
      times.value[i][salah] = time
      i++
    }
  }

  function buildTableRowData() {
    if (props.month == null) return

    const date = new Date(props.year, props.month - 1, 1)
    const monthNum = date.getMonth()
    let days = []
    let hijriNum = null

    let hijriMonth = getHijri(date, 'month')
    thisHijriMonth.value = hijriMonth
    nextHijriMonth.value = null

    while (date.getMonth() === monthNum) {
      hijriNum = getHijri(date, 'day')
      hijriMonth = getHijri(date, 'month')

      if (hijriMonth !== thisHijriMonth.value) nextHijriMonth.value = hijriMonth

      days.push({
        name: daysOfTheWeek[date.getDay()],
        number: date.getDate(),
        hijriNumber: hijriNum,
      })

      date.setDate(date.getDate() + 1)
    }

    setTimesData(days)

    tableRowData.value = days
  }

  function setTimesData(days) {
    times.value = {}

    days.forEach(day => {
      times.value[day.number] = {
        fajr: '3:45',
        fajrJamaaah: '1:00',
        sunrise: '12:00',
        dhuhr: '12:00',
        dhuhrJamaaah: '12:00',
        asr: '12:00',
        asrJamaaah: '12:00',
        maghrib: '12:00',
        isha: '12:00',
        ishaJamaaah: '12:00',
        ...props.data?.[day.number]
      }
    })
  }

  function saveTimes() {
    const data = {
      month: props.month,
      year: props.year,
      data: JSON.parse(JSON.stringify(times.value))
    }

    axios.post('http://localhost:8000/api/prayer-timetables', data)
      .then((response) => {
        console.log(response)
      })
      .catch((error) => {
        console.log(error)
      })
  }

  function getHijri(date, part = null) {
    const options = {
      day: 'numeric',
      month: 'long',
      weekday: 'long',
      year: 'numeric'
    }

    const hijri = new Intl.DateTimeFormat('en-GB-u-ca-islamic-umalqura', options)
    const parts = hijri.formatToParts(date)

    const result = parts.find(obj => obj.type == part)

    return result.value
  }

  onMounted(() => {
    buildTableRowData()
  })
</script>