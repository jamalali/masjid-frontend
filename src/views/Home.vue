<template>
  <div>
    <p>
      Current user ID is {{ userStore.id }}
    </p>
    <HelloWorld />
  </div>

</template>

<script setup>
  import HelloWorld from '@/components/HelloWorld.vue'
  import { useUserStore } from '@/store/user'

  const userStore = useUserStore()
</script>
