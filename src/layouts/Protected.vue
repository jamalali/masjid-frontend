<template>
  <v-app>
    <dashboard-bar @nav-icon-clicked="navIconClicked" />
    <nav-drawer />
    <v-main>
      <v-container fluid>
        <router-view />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
  import { ref } from 'vue'
  import NavDrawer from './components/protected/NavDrawer.vue'
  import DashboardBar from './components/protected/AppBar.vue'

  let drawer = ref(false)

  function navIconClicked() {
    drawer = !drawer
  }
</script>
