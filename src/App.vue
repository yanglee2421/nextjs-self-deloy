<script setup lang="ts">
import { provide } from "vue";
import { useGlobalStore } from "./stores/global";
import "@/static/style.scss";
const globalStore = useGlobalStore();

provide("appName", { globalStore });
</script>

<style scoped>
:global(page) {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  height: 100%;
}
</style>
