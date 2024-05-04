<template>
  <v-btn variant="plain" @click="handleLogoutClick">
    Logout
  </v-btn>
</template>

<script setup>
  import { useUserStore } from '@/store/user'

  const userStore = useUserStore()

  function handleLogoutClick() {
    userStore.logout()
  }
</script>