const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://www.demoblaze.com",
    defaultCommandTimeout: 10000,
    viewportWidth: 1366,
    viewportHeight:768,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
