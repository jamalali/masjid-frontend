<template>
  <h2 v-if="timetable">
    {{ getTimetableTitle(timetable) }}
  </h2>

  <router-link :to="{name: 'prayer-times-all'}">&lt; View all</router-link>

  <TimetableMonth v-if="timetable" :month="timetable.month" :year="timetable.year" :data="timetable.data" readonly />
</template>

<script setup>
  import { ref, onBeforeMount } from 'vue'
  import { useRoute } from 'vue-router'
  import { getTimetableTitle } from '@/helpers/timetables'
  import axios from 'axios'

  import TimetableMonth from './components/TimetableMonth'

  const route = useRoute()
  const timetable = ref(null)

  function getTimetable(id) {
    axios.get('http://localhost:8000/api/prayer-timetables/' + id)
      .then(({ data }) => {
        console.log(data)
        timetable.value = data
      })
      .catch((error) => {
        console.log(error)
      })
  }

  onBeforeMount(() => {
    console.log('show: onBeforeMount')
    getTimetable(route.params.id)
  })
</script>