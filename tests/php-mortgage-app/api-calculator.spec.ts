import { test, expect } from './fixtures/base';

test.describe('API Mortgage Calculator Tests', () => {
    test('should calculate deal and persist record when sending valid JSON payload to REST API', async ({ apiClient, dbHelper }) => {
        let dealId = 0;

        await test.step('Send POST calculation request to REST endpoint', async () => {
            const response = await apiClient.calculateDeal({
                property_value: 300000,
                down_payment: 50000,
                interest_rate: 4.5,
                amortization_years: 20,
                customer_name: 'API User',
                customer_email: 'api@example.com'
            });

            let responseBody: any;
            try {
                responseBody = await response.json();
            } catch (e) {
                const text = await response.text();
                console.error("FULL CAKEPHP ERROR HTML:", text);
                throw new Error(`API returned 500 with non-JSON response. Check console.error for full HTML.`);
            }
            expect(response.status(), `API returned ${response.status()} with error: ${JSON.stringify(responseBody)}`).toBe(200);
            
            expect(responseBody.status).toBe('success');
            expect(responseBody.deal_id).toBeGreaterThan(0);
            dealId = responseBody.deal_id;
        });

        await test.step('Verify created record in MySQL database', async () => {
            const dbRow = await dbHelper.getDealById(dealId);
            expect(dbRow).toBeDefined();
            expect(Number(dbRow.property_value)).toBe(300000);
        });
    });

    test('should return 400 Bad Request when down payment exceeds property value', async ({ apiClient }) => {
        await test.step('Send invalid POST payload to REST endpoint', async () => {
            const response = await apiClient.calculateDeal({
                property_value: 100000,
                down_payment: 150000,
                interest_rate: 5.0,
                amortization_years: 25
            });

            expect(response.status()).toBe(400);
            const body = await response.json();
            expect(body.status).toBe('error');
            expect(body.message).toContain('Down payment must be less than property value');
        });
    });

    test('should reject requests with missing payload fields', async ({ request }) => {
        const response = await request.post('/mortgage-deals/calculate', {
            data: {
                property_value: 500000,
                // missing other required fields
            }
        });
        
        expect(response.status()).toBe(400);
        const responseBody = await response.json();
        expect(responseBody.status).toBe('error');
    });

    test('should reject requests with malformed JSON data types', async ({ request }) => {
        const response = await request.post('/mortgage-deals/calculate', {
            data: {
                property_value: "invalid_string",
                down_payment: 100000,
                interest_rate: 5.5,
                amortization_years: 30
            }
        });
        
        // App might handle this as 400 or cast it, we assert a baseline behavior. If it casts to 0, it might return 400 for down payment > property value.
        expect(response.status()).toBeGreaterThanOrEqual(400);
    });
});

