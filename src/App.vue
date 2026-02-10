<script setup lang="ts">
import { provide } from "vue";
import { useGlobalStore } from "./stores/global";
import "@/static/style.scss";
const globalStore = useGlobalStore();

provide("appName", { globalStore });
</script>

<style></style>
