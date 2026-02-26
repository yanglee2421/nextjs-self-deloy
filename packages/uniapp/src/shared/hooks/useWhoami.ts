import { useWatcher } from 'alova/client'
import { storeToRefs } from 'pinia'
import { unref } from 'vue'
import { useAuthStore } from '@/shared/hooks/useAuthStore'
import { httpClient } from '@/shared/httpClient'

export function useWhoami() {
  const { token } = storeToRefs(useAuthStore())

  return useWatcher(() => {
    return httpClient.Post('/auth/whoami')
  }, [token], {
    immediate: true,
    middleware: (_, next) => {
      const authToken = unref(token)

      if (!authToken) {
        return
      }

      return next()
    },
  })
}
