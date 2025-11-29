<template>
  <div class="p-4 w-64 text-gray-700 bg-white rounded-2xl shadow select-none">
    <div class="text-sm font-medium">Moscow, RU</div>

    <div class="flex items-center mt-2">
      <div class="text-5xl font-semibold basis-1/2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="ml-auto w-10 h-10 text-orange-400"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path
            d="M3 15a4 4 0 0 0 4 4h10a5 5 0 0 0 0-10 6 6 0 0 0-11-2A4 4 0 0 0 3 15z"
          />
        </svg>
      </div>
      <div class="ml-2 basis-1/2">10°C</div>
    </div>

    <div class="mt-1 text-sm text-gray-500">
      Feels like 5°C. Broken clouds. Light breeze
    </div>

    <div class="mt-4 space-y-1 text-sm text-left">
      <div class="flex">
        <div class="basis-1/2">
          <font-awesome-icon icon="location-arrow" rotation="270" />
          <span> 3.0 m/s SSE</span>
        </div>
        <div class="basis-1/2">
          <font-awesome-icon icon="compass" />
          <span>1021 hPa</span>
        </div>
      </div>
      <div class="flex">
        <div class="basis-1/2">Humidity:97%</div>
        <div class="basis-1/2">Dew point: 0°C</div>
      </div>
      <div class="flex">
        <div class="basis-1/2">Visibility: 10.0 km</div>
      </div>
    </div>
  </div>
</template>

<script setup></script>

<style scoped></style>
