<script lang="ts" setup>
const props = defineProps<{
  user: unknown | null;
}>();

const router = useRouter();

watchEffect((onCleanup) => {
  const userValue = toValue(props.user);

  if (!userValue) return;

  const timeout = setInterval(async () => {
    await router.replaceAll({
      name: "home",
      animationType: "none",
      navType: "pushTab",
    });

    clearInterval(timeout);
  }, 200);

  onCleanup(() => {
    clearInterval(timeout);
  });
});
</script>

<script lang="ts">
export default {
  options: {
    addGlobalClass: true,
    virtualHost: true,
    styleIsolation: "shared",
  },
};
</script>

<template>
  <slot></slot>
</template>

<style scoped></style>
