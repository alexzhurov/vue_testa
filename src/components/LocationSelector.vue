<template>
  <div class=""></div>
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
