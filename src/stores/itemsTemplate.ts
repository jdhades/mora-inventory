import { defineStore } from 'pinia';

export const useitemsTemplateStore = defineStore('itemsTemplate', {
  state: () => ({
    itemsTemplate: [] as unknown[],
  }),

  actions: {
    setItemsTemplate(payload: unknown[]) {
      this.itemsTemplate = payload;
    },
  },
});
