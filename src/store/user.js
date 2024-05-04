import axios from 'axios'
import { defineStore } from 'pinia'
import { ref } from 'vue'

axios.defaults.withCredentials = true
axios.defaults.headers = {
  'Content-Type': 'application/json',
  'Accept': 'application/json'
}

export const useUserStore = defineStore('user', () => {

  let isAuthenticated = ref(false)
  let id = ref(null)
  let email = ref(null)
  let name = ref(null)

  function $reset() {
    isAuthenticated.value = false
    id.value = null
    email.value = null
    name.value = null
  }

  function register(payload) {
    axios.get('http://localhost:8000/sanctum/csrf-cookie').then(response => {
      axios.post('http://localhost:8000/register', payload)
        .then((response) => {
          console.log(response)
        })
        .catch((error) => {
          console.log(error)
        })
    })
  }

  function authenticate(payload) {
    axios.get('http://localhost:8000/sanctum/csrf-cookie').then(() => {
      axios.post('http://localhost:8000/login', payload)
        .then(() => {
          get()
        })
        .catch((error) => {
          console.log(error)
        })
    })
  }

  async function get() {
    return axios.get('http://localhost:8000/api/user')
      .then(response => {
        const userData = response.data
        id.value = userData.id
        email.value = userData.email
        name.value = userData.name
        isAuthenticated.value = true
      })
      .catch(() => {
        $reset()
      })
  }

  async function logout() {
    return axios.post('http://localhost:8000/logout')
      .then(() => {
        $reset()
      })
      .catch((error) => {
        console.log(error)
      })
  }

  return {
    isAuthenticated,
    id,
    email,
    name,
    $reset,
    register,
    authenticate,
    get,
    logout
  }
})