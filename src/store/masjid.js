import axios from 'axios'
import { defineStore } from 'pinia'
import { ref } from 'vue'

axios.defaults.withCredentials = true
axios.defaults.withXSRFToken = true
axios.defaults.headers = {
  'Content-Type': 'application/json',
  'Accept': 'application/json'
}

export const useMasjidStore = defineStore('masjid', () => {

  let timetables = ref(null)

  async function getTimetables() {
    return axios.get('http://localhost:8000/api/prayer-timetables')
      .then(({ data }) => {
        timetables.value = data
        console.log(data)
      })
      .catch((error) => {
        console.log(error)
      })
  }

  return {
    timetables,
    getTimetables
  }
})