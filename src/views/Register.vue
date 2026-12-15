<template>
  <v-row class="justify-center">
    <v-col>
      <v-card elevation="4" :loading="registering" style="max-width:400px;" class="mx-auto">
        <v-card-title tag="h1" class="font-weight-black text-center">
          Register
        </v-card-title>

        <v-card-text>
          <v-alert v-if="registerErrors.length" type="error" class="mb-5" icon="mdi-alert-circle-outline">
            <ul>
              <li v-for="(registerError, i) in registerErrors" :key="i" v-text="registerError"></li>
            </ul>
          </v-alert>

          <v-form
            v-model="valid"
            @submit.prevent="handleRegisterSubmission"
            class="mb-5"
          >
            <v-text-field
              label="Name"
              v-model="name"
              :rules="nameRules"
              density="compact"
              hide-details
              required
              class="mb-5"
            />
            <v-text-field
              label="Email"
              v-model="email"
              :rules="emailRules"
              density="compact"
              hide-details
              required
              class="mb-5"
            />
            <v-text-field
              label="Password"
              type="password"
              v-model="password"
              :rules="passwordRules"
              density="compact"
              hide-details
              required
              class="mb-5"
            />
            <v-text-field
              label="Confirm password"
              type="password"
              v-model="passwordConfirmation"
              :rules="passwordConfirmationRules"
              density="compact"
              hide-details
              required
              class="mb-5"
            />
          
            <v-btn block color="info" type="submit" :disabled="registering">
              {{ buttonText }}
              <v-icon
                icon="mdi-arrow-right"
              />
            </v-btn>
          </v-form>

          <p>
            Already have an account? <router-link :to="{name: 'login'}">Log In here</router-link>.
          </p>
        </v-card-text>
      </v-card>
    </v-col>
  </v-row>
</template>

<script setup>
  import { storeToRefs } from 'pinia'
  import { useUserStore } from '@/store/user'
  import { ref, computed, watch } from 'vue'
  import router from '@/router'

  const valid = ref(true)
  const name = ref('')
  const email = ref('')
  const password = ref('')
  const passwordConfirmation = ref('')
  
  const nameRules = ref([v => !!v || 'Name is required'])
  const emailRules = ref([v => !!v || 'Email is required'])
  const passwordRules = ref([v => !!v || 'Password is required'])
  const passwordConfirmationRules = ref([v => !!v || 'Password confirmation is required'])

  const userStore = useUserStore()
  const { isAuthenticated, registering, registerErrors } = storeToRefs(userStore)

  watch(isAuthenticated, (value) => {
    if (value) router.push('/dashboard')
  })

  const buttonText = computed(() => {
    return registering.value ? 'Registering...' : 'Register'
  })

  function handleRegisterSubmission() {
    if (!valid.value) return false
    userStore.register({
      name: name.value,
      email: email.value,
      password: password.value,
      password_confirmation: passwordConfirmation.value
    })
  }
</script>
