import { defineStore } from "pinia";
import * as yup from "yup";
import { reactive, watch } from "vue";
import { v4 as uuidv4 } from "uuid";

export type AccountType = "local" | "ldap";

export interface IMark {
  text: string;
}

export interface IAccount {
  id: string;
  marks: IMark[];
  type: AccountType;
  login: string;
  password: string | null;
}

export interface IAccountErrors {
  login?: boolean;
  password?: boolean;
}

type ErrorsMap = Record<string, IAccountErrors>;

const createAccount = (): IAccount => ({
  id: uuidv4(),
  marks: [{ text: "" }],
  type: "local",
  login: "",
  password: null,
});

export const useAccountStore = defineStore("accountStore", () => {
  // Validation schemes
  const loginRule = yup
    .string()
    .max(100, "Логин должен быть не больше 100 символов")
    .required("Логин обязателен");

  const localSchema = yup.object({
    login: loginRule,
    password: yup
      .string()
      .max(100, "Пароль должен быть не больше 100 символов")
      .required("Пароль обязателен"),
  });
  const ldapSchema = yup.object({ login: loginRule });

  // State
  const accounts = reactive<IAccount[]>(loadAccounts());
  const errors = reactive<ErrorsMap>({});

  function loadAccounts(): IAccount[] {
    try {
      const item = localStorage.getItem("accounts");
      if (item) {
        return JSON.parse(item);
      }
      return [createAccount()];
    } catch {
      return [createAccount()];
    }
  }

  watch(
    () => accounts,
    () => {
      localStorage.setItem("accounts", JSON.stringify(accounts));
    },
    { deep: true }
  );
  // Actions
  function addAccount() {
    accounts.push(createAccount());
  }

  function removeAccount(id: string) {
    const index = accounts.findIndex((acc) => acc.id === id);
    if (index !== -1) {
      accounts.splice(index, 1);
    }
    if (accounts.length === 0) {
      addAccount();
    }
  }

  function setMarks(id: string, marksString: string) {
    const account = accounts.find((acc) => acc.id === id);
    if (account) {
      account.marks = marksString.split(";").map((text) => ({ text }));
    }
  }

  function saveAccount(account: IAccount) {
    const index = accounts.findIndex((acc) => acc.id === account.id);
    if (index !== -1) {
      accounts[index] = account;
    }

    validateAccount(account);
  }

  async function validateAccount(
    account: IAccount
  ): Promise<{ valid: boolean; errors: IAccountErrors | null }> {
    try {
      if (account.type === "local") {
        await localSchema.validate(account, { abortEarly: false });
      } else {
        await ldapSchema.validate(account, { abortEarly: false });
      }

      errors[account.id] = {};
      return { valid: true, errors: null };
    } catch (e: any) {
      const errs: IAccountErrors = {};
      e.inner.forEach((error: any) => {
        if (error.path === "login") errs.login = true;
        if (error.path === "password") errs.password = true;
      });

      errors[account.id] = errs;
      return { valid: false, errors: errs };
    }
  }
  return {
    accounts,
    errors,
    addAccount,
    removeAccount,
    setMarks,
    saveAccount,
    validateAccount,
  };
});
