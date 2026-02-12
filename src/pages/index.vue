<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query'

definePage({
  type: 'home',
})

const query = useQuery({
  queryKey: ['todos'],
  queryFn: async () => {
    const restult = await uni.request({
      url: 'https://jsonplaceholder.typicode.com/todos/1',
    })

    return restult.data
  },
})
</script>

<template>
  <AppLogos />
  <InputEntry />
  {{ query.status }}
</template>

<style></style>
