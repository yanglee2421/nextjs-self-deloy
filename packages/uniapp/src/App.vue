<script setup lang="ts">
import { WHOAMI_DATA, WHOAMI_LOADING } from "@/shared/instances/symbol";
import { useWhoami } from "./shared/hooks/auth";
import { useAuthStore } from "./shared/hooks/useAuthStore";

onLaunch(() => {});
const { data, loading, send, abort } = useWhoami();
const store = useAuthStore();

const showLoading = computed(() => {
  const refreshToken = store.refreshToken;
  const loadingValue = toValue(loading);

  if (!refreshToken) {
    return false;
  }

  return loadingValue;
});

const hasUser = computed(() => {
  const refreshToken = store.refreshToken;
  const dataValue = toValue(data);

  if (!refreshToken) {
    return false;
  }

  return !!dataValue;
});

const hasRefreshToken = computed(() => {
  const refreshToken = store.refreshToken;

  return !!refreshToken;
});

watchEffect(() => {
  const enableQuery = toValue(hasRefreshToken);

  if (enableQuery) {
    send();
  } else {
    abort();
  }
});

provide(WHOAMI_DATA, hasUser);
provide(WHOAMI_LOADING, showLoading);
</script>

<style lang="scss">
.page-wraper {
  min-height: calc(100vh - var(--window-top));
  box-sizing: border-box;
  background: #f9f9f9;
}

.wot-theme-dark.page-wraper {
  background: #222;
}
</style>
