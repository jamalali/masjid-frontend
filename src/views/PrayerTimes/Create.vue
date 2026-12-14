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
        return-object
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

  export default {
    components: {
      TimetableMonth
    },
    data () {
      return {
        selectedYear: new Date().getFullYear().toString(),
        selectedMonth: null,
        months: [
          {
            title: 'January',
            value: 0
          },
          {
            title: 'February',
            value: 1
          },
          {
            title: 'March',
            value: 2
          },
          {
            title: 'April',
            value: 3
          },
          {
            title: 'May',
            value: 4
          },
          {
            title: 'June',
            value: 5
          },
          {
            title: 'July',
            value: 6
          },
          {
            title: 'August',
            value: 7
          },
          {
            title: 'September',
            value: 8
          },
          {
            title: 'October',
            value: 9
          },
          {
            title: 'November',
            value: 10
          },
          {
            title: 'December',
            value: 11
          }
        ] 
      }
    },
    mounted() {
      this.selectedMonth = this.months[new Date().getMonth()]
    }
  }
</script>