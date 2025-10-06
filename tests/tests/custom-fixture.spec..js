// tests/custom-fixture.spec.js
// :white_check_mark: Import the extended test & expect from the fixture file
// Notice the capital "F" to match the folder name
const { test, expect } = require('../Fixtures/customfixtures.js');
test('use demoUser custom fixture', async ({ demoUser }) => {
  console.log(`Testing with user: ${demoUser.email}`);
  expect(demoUser.email).toContain('@example.com');
  expect(demoUser.password).toEqual('Password123!');
});
