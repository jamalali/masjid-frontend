<template>
  <v-row>
    <v-col>
      <v-card elevation="4" :loading="authenticating" style="max-width:400px;" class="mx-auto">
        <v-card-title tag="h2" class="font-weight-black text-center">
          Log In
        </v-card-title>

        <v-card-text>
          <v-alert v-if="loginErrors.length" type="error" class="mb-5" icon="mdi-alert-circle-outline">
            <ul>
              <li v-for="(loginError, i) in loginErrors" :key="i" v-text="loginError"></li>
            </ul>
          </v-alert>

          <v-form
            v-model="valid"
            @submit.prevent="handleLoginSubmission"
            novalidate
            class="mb-5"
          >
            <v-text-field
              label="Email"
              v-model="email"
              :rules="emailRules"
              density="compact"
              class="mb-5"
              hide-details
              required
            />
            <v-text-field
              label="Password"
              type="password"
              v-model="password"
              :rules="passwordRules"
              density="compact"
              hide-details
              required
            />
            <v-checkbox
              hide-details
              v-model="remember"
              label="Remember me"
            />
            <v-btn block color="info" :disabled="authenticating" type="submit">
              {{ loginButtonText }}
              <v-icon
                icon="mdi-arrow-right"
              />
            </v-btn>
          </v-form>

          <p>
            Don't have an account? <router-link :to="{name: 'register'}">Register here</router-link>.
          </p>
        </v-card-text>
      </v-card>      
    </v-col>
  </v-row>
</template>

<script setup>
  import { storeToRefs } from 'pinia'
  import { useUserStore } from '@/store/user'
  import { ref, watch, computed } from 'vue'
  import router from '@/router'

  const valid = ref(true)
  const email = ref('')
  const password = ref('')
  const remember = ref(false)

  const emailRules = ref([v => !!v || 'E-mail is required'])
  const passwordRules = ref([v => !!v || 'Password is required'])

  const userStore = useUserStore()
  const { isAuthenticated, loginErrors, authenticating } = storeToRefs(userStore)

  watch(isAuthenticated, (value) => {
    if (value) router.push('/dashboard')
  })

  const loginButtonText = computed(() => {
    return authenticating.value ? 'Logging in...' : 'Log in'
  })

  function handleLoginSubmission() {
    if (!valid.value) return false

    userStore.authenticate({
      email: email.value,
      password: password.value,
      remember: remember.value
    })
  }
</script>
