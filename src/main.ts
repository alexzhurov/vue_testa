import { createApp } from "vue";
import { createPinia } from "pinia";
import { library } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";

import App from "./App.vue";
import "./assets/tailwind.css";

import {
  // faTrash,
  faGear,
  faLocationArrow,
  faCompass,
  faBars,
  faTrashCan,
  faArrowTurnDown,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

// Add the imported icons to the library
library.add(
  // faTrash,
  faGear,
  faLocationArrow,
  faCompass,
  faBars,
  faBars,
  faTrashCan,
  faArrowTurnDown,
  faXmark
);
//---------------
const pinia = createPinia();
const app = createApp(App);

app.use(pinia);
app.component("font-awesome-icon", FontAwesomeIcon); // For Vue 3
app.mount("#app");
