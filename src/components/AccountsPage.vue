<template>
  <div class="container px-4 mx-auto">
    <div class="mx-auto sm:w-full md:w-4/5 lg:w-1/2"></div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { useAccountStore, IAccount, AccountType } from "@/stores/accounts";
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
    isShowPassCol() {
      return this.accountStore.accounts.find(
        (a: IAccount) => a.type === "local"
      );
    },
    getMarksText(account: IAccount) {
      return account.marks.map((v) => v.text).join(";");
    },
    handleTypeChange(account: IAccount, value: AccountType) {
      if (value === "ldap") {
        account.password = null;
      } else {
        account.password = "";
      }
      this.accountStore.saveAccount(account);
    },
    handleLoginChange(account: IAccount, value: AccountType) {
      account.login = value;
      this.accountStore.saveAccount(account);
    },
    handlePasswordChange(account: IAccount, value: AccountType) {
      account.password = value;
      this.accountStore.saveAccount(account);
    },
    toShowPassword(rowIndex: number) {
      const ref = this.$refs["passwordInput_" + rowIndex];
      if (Array.isArray(ref)) {
        const inputEl = ref[0] as HTMLInputElement;
        if (inputEl.type === "text") {
          inputEl.type = "password";
        } else {
          inputEl.type = "text";
        }
      }
    },
  },
});
</script>

<style scoped>
.table__select {
  @apply border;
  @apply rounded;
  @apply w-full;
  @apply py-2;
  @apply px-3;
  @apply text-gray-700;
  @apply leading-tight;
  min-width: 140px;
}
</style>
