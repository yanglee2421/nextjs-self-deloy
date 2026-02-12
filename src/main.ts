import {
  focusManager,
  onlineManager,
  QueryClient,
  VueQueryPlugin,
} from '@tanstack/vue-query'
import { createPinia } from 'pinia'
import { createSSRApp } from 'vue'
import App from './App.vue'
import 'abortcontroller-polyfill/dist/abortcontroller-polyfill-only'
import 'uno.css'

export function createApp() {
  const pinia = createPinia()
  const app = createSSRApp(App)

  onlineManager.setEventListener((setOnline) => {
    const listener = (res: UniApp.OnNetworkStatusChangeSuccess) => {
      setOnline(res.isConnected)
    }

    uni.onNetworkStatusChange(listener)

    return () => {
      uni.offNetworkStatusChange(listener)
    }
  })

  focusManager.setEventListener((setFocused) => {
    const handleAppShow = () => {
      setFocused(true)
    }

    const handleAppHide = () => {
      setFocused(false)
    }

    uni.onAppShow(handleAppShow)
    uni.onAppHide(handleAppHide)

    return () => {
      uni.offAppShow(handleAppShow)
      uni.offAppHide(handleAppHide)
    }
  })

  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 60,
        gcTime: 1000 * 60 * 2,

        refetchOnMount: true,
        refetchOnReconnect: true,
        refetchOnWindowFocus: true,

        retry: 1,
        retryDelay(attemptIndex) {
          return Math.min(1000 * 2 ** attemptIndex, 1000 * 8)
        },
      },
    },
  })

  app.use(pinia)
  app.use(VueQueryPlugin, { queryClient })

  return {
    app,
  }
}
