<template>
  <div class="">
    <font-awesome-icon icon="xmark" />
    <font-awesome-icon icon="gear" />
    <font-awesome-icon icon="bars" />
    <!-- trash -->
    <font-awesome-icon icon="trash-can" />

    <!-- arrows -->
    <font-awesome-icon icon="arrow-turn-down" rotation="90" />
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { useAccountStore, IAccount } from "@/stores/accounts";
import { mapState } from "pinia";

export default defineComponent({
  setup() {
    const accountStore = useAccountStore();
    return {
      accountStore,
    };
  },
  computed: {
    ...mapState(useAccountStore, ["accounts"]),
  },
  methods: {
    getMarksText(account: IAccount) {
      return account.marks.map((v) => v.text).join(";");
    },
  },
});
</script>

<style scoped></style>
