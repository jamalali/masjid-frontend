<template>
  <h2>
    All
  </h2>

  <v-table density="compact">
    <thead>
      <tr>
        <th>
          Name
        </th>
        <th>
          Status
        </th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="timetable in timetables" :key="timetable.id" @click="this.$router.push({ name: 'prayer-times-show', params: { id: timetable.id }})">
        <td>
          {{ getTimetableTitle(timetable) }}
        </td>
        <td>
          Inactive
        </td>
      </tr>
    </tbody>
  </v-table>
</template>

<script setup>
  import { storeToRefs } from 'pinia'
  import { onMounted } from 'vue'
  import { useMasjidStore } from '@/store/masjid'
  import { getTimetableTitle } from '@/helpers/timetables'

  const masjidStore = useMasjidStore()
  const { timetables } = storeToRefs(masjidStore)

  onMounted(() => {
    if (!timetables.value) masjidStore.getTimetables()
  })
</script>