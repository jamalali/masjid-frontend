<template>
  <v-layout>
    <dashboard-bar />
    <nav-drawer />
    <v-main>
      <v-container fluid>
        <router-view />
      </v-container>
    </v-main>
  </v-layout>
</template>

<script setup>
  import NavDrawer from './components/private/NavDrawer.vue'
  import DashboardBar from './components/private/AppBar.vue'
</script>