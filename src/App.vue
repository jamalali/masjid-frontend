<template>
  <router-view />
</template>

<script setup>
  import { storeToRefs } from 'pinia'
  import { onMounted, watch } from 'vue'
  import { useUserStore } from '@/store/user'
  import router from '@/router'

  const userStore = useUserStore()
  const { isAuthenticated } = storeToRefs(userStore)

  watch(isAuthenticated, (value) => {
    if (!value) sendToLogin()
  })

  function sendToLogin() {
    router.push('/login')
  }

  onMounted(() => {
    userStore.get()
      .then(() => {
        if (!isAuthenticated.value) sendToLogin()
      })
      .catch(() => {
        sendToLogin()
      })
  })
</script>
