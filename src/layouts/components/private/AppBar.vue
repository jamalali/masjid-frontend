<template>
  <v-app-bar color="primary">
    <template v-slot:prepend>
      <v-app-bar-nav-icon @click.stop="navDrawer = !navDrawer"></v-app-bar-nav-icon>
    </template>

    <v-app-bar-title>
      <v-icon icon="mdi-mosque-outline" />
      Our Masjid
    </v-app-bar-title>

    <template v-slot:append>
      <LogoutButton />
    </template>
  </v-app-bar>
</template>

<script setup>
  import { storeToRefs } from 'pinia'
  import { useAppStore } from '@/store/app'
  import LogoutButton from '@/components/LogoutBtn.vue'

  const appStore = useAppStore()
  const { navDrawer } = storeToRefs(appStore)
</script>