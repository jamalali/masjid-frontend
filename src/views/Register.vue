<template>
  <v-row justify="center">
    <v-col cols="4">
      <v-card elevation="4" :loading="loading">
        <v-card-title tag="h1" class="font-weight-black">
          Register
        </v-card-title>
        <v-card-text>
          <v-form
            v-model="valid"
            @submit.prevent="handleRegisterSubmission"
          >
            <v-text-field
              label="Name"
              v-model="name"
              :rules="nameRules"
              density="compact"
              required
            />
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
            <v-text-field
              label="Confirm password"
              type="password"
              v-model="passwordConfirmation"
              :rules="passwordConfirmationRules"
              density="compact"
              required
            />
            <div class="justify-end d-flex">
              <v-btn color="info" type="submit">
                Register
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
  import { useUserStore } from '@/store/user'
  import { ref } from 'vue'

  const valid = ref(true)
  const name = ref('')
  const email = ref('')
  const password = ref('')
  const passwordConfirmation = ref('')

  let loading = ref(false)

  const nameRules = ref([v => !!v || 'Name is required'])
  const emailRules = ref([v => !!v || 'Email is required'])
  const passwordRules = ref([v => !!v || 'Password is required'])
  const passwordConfirmationRules = ref([v => !!v || 'Password confirmation is required'])

  const userStore = useUserStore()

  function handleRegisterSubmission() {
    if (!valid.value) return false

    loading.value = true

    userStore.register({
      name: name.value,
      email: email.value,
      password: password.value,
      password_confirmation: passwordConfirmation.value
    })
  }

  function handleRegisterClick() {

    // Do some validation here
    if (name.value == null || email.value == null || password.value == null || passwordConfirmation.value == null) return false
    if (password.value !== passwordConfirmation.value) return false

    userStore.register({
      name: name.value,
      email: email.value,
      password: password.value,
      password_confirmation: passwordConfirmation.value
    })
  }
</script>
