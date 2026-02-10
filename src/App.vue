<script setup lang="ts">
import { provide } from "vue";
import { useGlobalStore } from "./stores/global";
import "@/static/style.scss";
const globalStore = useGlobalStore();

provide("appName", { globalStore });
</script>

<style lang="scss">
page {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  height: 100%;
}
view {
  box-sizing: border-box;
}
view,
text,
button,
input,
textarea {
  color: $uni-text-color;
}
input,
textarea {
  &::placeholder {
    color: $uni-text-color-placeholder;
  }
}
button,
input,
textarea {
  &:disabled {
    color: $uni-text-color-disable;
  }
}
</style>
