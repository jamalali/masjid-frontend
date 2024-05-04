<template>
  <v-row justify="center">
    <v-col cols="3">
      <v-card elevation="4" :loading="loading">
        <v-card-title tag="h1" class="font-weight-black">
          Login
        </v-card-title>
        <v-card-text>
          <v-form
            v-model="valid"
            @submit.prevent="handleLoginSubmission"
          >
            <v-text-field
              label="Email"
              v-model="email"
              :rules="emailRules"
              density="compact"
              required
            />
            <v-text-field
              label="Password"
              type="password"
              v-model="password"
              :rules="passwordRules"
              density="compact"
              required
            />
            <div class="align-center d-flex">
              <v-checkbox
                hide-details
                v-model="remember"
                label="Remember me"
              />
              <v-btn color="info" type="submit">
                Login
                <v-icon
                  icon="mdi-arrow-right"
                />
              </v-btn>
            </div>
          </v-form>
        </v-card-text>
      </v-card>      
    </v-col>
  </v-row>
</template>

<script setup>
  import { storeToRefs } from 'pinia'
  import { useUserStore } from '@/store/user'
  import { ref, watch, onMounted } from 'vue'
  import router from '@/router'

  const valid = ref(true)
  const email = ref('')
  const password = ref('')
  const remember = ref(false)

  let loading = ref(false)

  const emailRules = ref([v => !!v || 'E-mail is required'])
  const passwordRules = ref([v => !!v || 'Password is required'])

  const userStore = useUserStore()
  const { isAuthenticated } = storeToRefs(userStore)

  watch(isAuthenticated, (value) => {
    if (value) router.push('/dashboard')
  })

  function handleLoginSubmission() {
    if (!valid.value) return false

    loading.value = true

    const data = {
      email: email.value,
      password: password.value,
      remember: remember.value
    }

    userStore.authenticate(data)
  }

  onMounted(() => {
    userStore.get()
      .then(() => {
        if (isAuthenticated.value) router.push('/dashboard')
      })
  })
</script>
