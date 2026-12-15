import axios from 'axios'
import { defineStore } from 'pinia'
import { ref } from 'vue'

axios.defaults.withCredentials = true
axios.defaults.withXSRFToken = true
axios.defaults.headers = {
  'Content-Type': 'application/json',
  'Accept': 'application/json'
}

export const useUserStore = defineStore('user', () => {

  let isAuthenticated = ref(false)
  let id = ref(null)
  let email = ref(null)
  let name = ref(null)

  let authenticating = ref(false)
  let loginErrors = ref([])

  let registering = ref(false)
  let registerErrors = ref([])

  function $reset() {
    isAuthenticated.value = false
    id.value = null
    email.value = null
    name.value = null
  }

  function register(payload) {
    registering.value = true
    registerErrors.value = []

    axios.get('http://localhost:8000/sanctum/csrf-cookie').then(() => {
      axios.post('http://localhost:8000/register', payload)
        .then(() => {
          registering.value = false
          get()
        })
        .catch(({ response }) => {
          const groupedErrors = response.data.errors

          for (const errorGroup in groupedErrors) {
            groupedErrors[errorGroup].forEach(err => {
              registerErrors.value.push(err)
            })
          }

          registering.value = false
        })
    })
  }

  function authenticate(payload) {
    authenticating.value = true
    loginErrors.value = []

    axios.get('http://localhost:8000/sanctum/csrf-cookie').then(() => {
      axios.post('http://localhost:8000/login', payload)
        .then(() => {
          authenticating.value = false
          get()
        })
        .catch(({ response }) => {
          const msg = response.data.message
          loginErrors.value.push(msg)
          authenticating.value = false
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
    loginErrors,
    authenticating,
    registerErrors,
    registering,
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