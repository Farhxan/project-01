// fixtures/customFixtures.js
const base = require('@playwright/test');


// Extend the built-in test with a custom fixture `demoUser`
const test = base.test.extend({
  // The structure is: fixtureName: async ({ dependencies }, use) => { ... }
  demoUser: async ({}, use) => {
    const user = {
      name: 'Auto Tester',
      email: 'autotest+demo@example.com',
      password: 'Password123!'
    };
    
    // 💡 Setup logic goes here (e.g., await api.createUser(user))
    
    await use(user); // ⬅️ THIS GIVES THE 'user' OBJECT TO THE TEST!
    
    // 💡 Teardown logic goes here (e.g., await api.deleteUser(user))
  }
});


module.exports = { test, expect: base.expect }; // Export the extended test object