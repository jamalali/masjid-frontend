<template>
  <div>
    <h1>
      Dashboard
    </h1>
    
    <HelloWorld />
  </div>

</template>

<script setup>
  import HelloWorld from '@/components/HelloWorld.vue'
  import { useUserStore } from '@/store/user'

  const userStore = useUserStore()
</script>
