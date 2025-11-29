<template>
  <WeatherCard />
</template>

<script lang="ts">
import WeatherCard from "./components/WeatherCard.vue";

export default {
  components: {
    WeatherCard,
  },
};
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
</style>
