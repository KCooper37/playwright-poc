import { APIRequestContext } from '@playwright/test';

export interface MortgagePayload {
    property_value: number;
    down_payment: number;
    interest_rate: number;
    amortization_years: number;
    customer_name?: string;
    customer_email?: string;
}

export class ApiClient {
    readonly request: APIRequestContext;

    constructor(request: APIRequestContext) {
        this.request = request;
    }

    async calculateDeal(payload: MortgagePayload) {
        return await this.request.post('/mortgage-deals/calculate', {
            data: payload
        });
    }
}
