<template>
  <v-app-bar color="primary">
    <template v-slot:prepend>
      <v-app-bar-nav-icon class="d-lg-none" @click.stop="$emit('navIconClicked')"></v-app-bar-nav-icon>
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
  import LogoutButton from '@/components/LogoutBtn.vue'
</script>
