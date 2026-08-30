# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/php-mortgage-app/api-calculator.spec.ts >> API Mortgage Calculator Tests >> should calculate deal and persist record when sending valid JSON payload to REST API
- Location: tests/php-mortgage-app/api-calculator.spec.ts:4:9

# Error details

```
Error: API returned 500 with non-JSON response. Check console.error for full HTML.
```

# Test source

```ts
  1  | import { test, expect } from './fixtures/base';
  2  | 
  3  | test.describe('API Mortgage Calculator Tests', () => {
  4  |     test('should calculate deal and persist record when sending valid JSON payload to REST API', async ({ apiClient, dbHelper }) => {
  5  |         let dealId = 0;
  6  | 
  7  |         await test.step('Send POST calculation request to REST endpoint', async () => {
  8  |             const response = await apiClient.calculateDeal({
  9  |                 property_value: 300000,
  10 |                 down_payment: 50000,
  11 |                 interest_rate: 4.5,
  12 |                 amortization_years: 20,
  13 |                 customer_name: 'API User',
  14 |                 customer_email: 'api@example.com'
  15 |             });
  16 | 
  17 |             let responseBody: any;
  18 |             try {
  19 |                 responseBody = await response.json();
  20 |             } catch (e) {
  21 |                 const text = await response.text();
  22 |                 console.error("FULL CAKEPHP ERROR HTML:", text);
> 23 |                 throw new Error(`API returned 500 with non-JSON response. Check console.error for full HTML.`);
     |                       ^ Error: API returned 500 with non-JSON response. Check console.error for full HTML.
  24 |             }
  25 |             expect(response.status(), `API returned ${response.status()} with error: ${JSON.stringify(responseBody)}`).toBe(200);
  26 |             
  27 |             expect(responseBody.status).toBe('success');
  28 |             expect(responseBody.deal_id).toBeGreaterThan(0);
  29 |             dealId = responseBody.deal_id;
  30 |         });
  31 | 
  32 |         await test.step('Verify created record in MySQL database', async () => {
  33 |             const dbRow = await dbHelper.getDealById(dealId);
  34 |             expect(dbRow).toBeDefined();
  35 |             expect(Number(dbRow.property_value)).toBe(300000);
  36 |         });
  37 |     });
  38 | 
  39 |     test('should return 400 Bad Request when down payment exceeds property value', async ({ apiClient }) => {
  40 |         await test.step('Send invalid POST payload to REST endpoint', async () => {
  41 |             const response = await apiClient.calculateDeal({
  42 |                 property_value: 100000,
  43 |                 down_payment: 150000,
  44 |                 interest_rate: 5.0,
  45 |                 amortization_years: 25
  46 |             });
  47 | 
  48 |             expect(response.status()).toBe(400);
  49 |             const body = await response.json();
  50 |             expect(body.status).toBe('error');
  51 |             expect(body.message).toContain('Down payment must be less than property value');
  52 |         });
  53 |     });
  54 | 
  55 |     test('should reject requests with missing payload fields', async ({ request }) => {
  56 |         const response = await request.post('/mortgage-deals/calculate', {
  57 |             data: {
  58 |                 property_value: 500000,
  59 |                 // missing other required fields
  60 |             }
  61 |         });
  62 |         
  63 |         expect(response.status()).toBe(400);
  64 |         const responseBody = await response.json();
  65 |         expect(responseBody.status).toBe('error');
  66 |     });
  67 | 
  68 |     test('should reject requests with malformed JSON data types', async ({ request }) => {
  69 |         const response = await request.post('/mortgage-deals/calculate', {
  70 |             data: {
  71 |                 property_value: "invalid_string",
  72 |                 down_payment: 100000,
  73 |                 interest_rate: 5.5,
  74 |                 amortization_years: 30
  75 |             }
  76 |         });
  77 |         
  78 |         // App might handle this as 400 or cast it, we assert a baseline behavior. If it casts to 0, it might return 400 for down payment > property value.
  79 |         expect(response.status()).toBeGreaterThanOrEqual(400);
  80 |     });
  81 | });
  82 | 
  83 | 
```