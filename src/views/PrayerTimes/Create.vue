<template>
  <h2>
    Create a new timetable
  </h2>

  <v-row>
    <v-col cols="6">
      <v-select
        v-model="selectedMonth"
        density="compact"
        label="Month"
        :items="months"
      />
    </v-col>
    <v-col cols="6">
      <v-text-field
        v-model="selectedYear"
        density="compact"
        label="Year"
      />
    </v-col>
  </v-row>

  <timetable-month :month="selectedMonth" :year="selectedYear" />
</template>

<script>
  import TimetableMonth from './components/TimetableMonth'
  import { getMonthName } from '@/helpers/timetables'

  export default {
    components: {
      TimetableMonth
    },
    data () {
      return {
        selectedYear: new Date().getFullYear().toString(),
        selectedMonth: null,
        months: Array.from({ length: 12 }, (_, i) => ({
          title: getMonthName(i + 1),
          value: i + 1
        }))
      }
    },
    mounted() {
      this.selectedMonth = new Date().getMonth() + 1
    }
  }
</script>