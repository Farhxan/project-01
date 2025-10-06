// Import the basic tools we need from Playwright
const { test, expect } = require('@playwright/test');

// We use 'test.describe' to group all our API tests for reqres.in
test.describe('Reqres.in API Tests', () => {

    // The 'request' is automatically provided by Playwright when listed here.
    test('should successfully list users (GET)', async ({ request }) => {
        
        // 1. Send the GET request
        // request.get() sends a request to fetch data.
        // We are asking for the list of users on 'page 2'.
        const response = await request.get('https://reqres.in/api/users?page=2');

        // 2. ASSERTION 1: Verify the Status Code
        // response.status() gives us the result code from the server (e.g., 200, 404, 500).
        // 200 means 'OK' or 'Success'. This is the first thing to check!
        expect(response.status()).toBe(200);

        // 3. Convert the Response Body to a usable object
        // The server sends the data as a big string (JSON). response.json() converts it into 
        // a JavaScript object we can easily check, like turning a sealed package into readable contents.
        const responseBody = await response.json();

        // 4. ASSERTION 2: Verify the Response Body (JSON Content)
        // We check that the 'page' field in the JSON matches what we requested (which is 2).
        expect(responseBody.page).toBe(2);
        
        // The API promises to return 6 users per page, so we check the length of the 'data' array.
        expect(responseBody.data.length).toBe(6);

        // Check a specific detail of the first user to ensure the data is correct.
        expect(responseBody.data[0].email).toBe('michael.lawson@reqres.in');
    });

});
