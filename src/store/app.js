import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  
  let navDrawer = ref(false)

  return {
    navDrawer
  }
})
