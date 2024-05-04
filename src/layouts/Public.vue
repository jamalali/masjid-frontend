<template>
  <v-app>
    <public-bar />
    <v-main>
      <v-container fluid>
        <v-row>
          <v-col>
            <router-view />
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
  import PublicBar from './components/public/AppBar.vue'
</script>