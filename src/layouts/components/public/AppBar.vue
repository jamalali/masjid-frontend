<template>
  <v-app-bar flat>
    <v-app-bar-title>
      <v-btn variant="plain" @click="this.$router.push({ name: 'home' })" size="x-large">
        <v-icon icon="mdi-mosque-outline" class="mr-2" />
        My Masjid
      </v-btn>
    </v-app-bar-title>

    <v-btn variant="plain" @click="this.$router.push({ name: 'register' })">
      Register
    </v-btn>

    <v-btn variant="plain" @click="this.$router.push({ name: 'login' })">
      Login
    </v-btn>
  </v-app-bar>
</template>