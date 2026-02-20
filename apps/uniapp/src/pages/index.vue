<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query'
import { request } from '@/api/request'

definePage({
  type: 'page',
  layout: 'home',
})

const store = useGlobalStore()

const query = useQuery({
  queryKey: ['todos'],
  queryFn: async () => {
    const restult = await request({
      url: 'https://jsonplaceholder.typicode.com/todos/1',
    })

    return restult.data
  },
})
</script>

<template>
  <view uno-flex="~ col" uno-p-3 class="items-stretch justify-center">
    <WdText :text="query.status.value" />
    <WdButton @click="query.refetch()">
      Refetch
    </WdButton>
    <WdButton @click="store.user = null">
      Sign Out
    </WdButton>
  </view>
</template>

<style></style>
