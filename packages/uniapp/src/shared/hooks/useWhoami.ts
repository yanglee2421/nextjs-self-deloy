import { useWatcher } from 'alova/client'
import { storeToRefs } from 'pinia'
import { unref } from 'vue'
import { useAuthStore } from '@/shared/hooks/useAuthStore'
import { httpClient } from '@/shared/httpClient'

export function useWhoami() {
  const { refreshToken } = storeToRefs(useAuthStore())

  return useWatcher(() => {
    return httpClient.Post('/auth/whoami', {}, {
      enableCache: true,
      cacheFor: Infinity,
    })
  }, [refreshToken], {
    immediate: true,
    middleware: (_, next) => {
      const authToken = unref(refreshToken)

      if (!authToken) {
        return
      }

      return next()
    },

  })
}
