<template>
  <v-navigation-drawer v-model="navDrawer">
    <v-list nav density="compact">

      <v-list-item @click="this.$router.push({ name: 'dashboard' })">
        <template v-slot:prepend>
          <v-icon icon="mdi-view-dashboard-outline"></v-icon>
        </template>
        Dashboard
      </v-list-item>

      <hr class="v-divider v-theme--light" aria-orientation="horizontal" role="separator">

      <v-list-item
        type="subheader"
        title="Prayer Times"
      />

      <v-list-item @click="this.$router.push({ name: 'prayer-times-all' })">
        <template v-slot:prepend>
          <v-icon icon="mdi-list-box-outline"></v-icon>
        </template>
        All
      </v-list-item>

      <v-list-item @click="this.$router.push({ name: 'prayer-times-current' })">
        <template v-slot:prepend>
          <v-icon icon="mdi-bookmark-check-outline"></v-icon>
        </template>
        Current
      </v-list-item>

      <v-list-item @click="this.$router.push({ name: 'prayer-times-create' })">
        <template v-slot:prepend>
          <v-icon icon="mdi-plus"></v-icon>
        </template>
        Add
      </v-list-item>

    </v-list>
  </v-navigation-drawer>
</template>

<script setup>
  import { storeToRefs } from 'pinia'
  import { useAppStore } from '@/store/app'

  const appStore = useAppStore()
  const { navDrawer } = storeToRefs(appStore)
</script>