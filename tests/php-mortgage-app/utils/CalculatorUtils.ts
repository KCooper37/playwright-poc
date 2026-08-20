export function calculateExpectedMonthlyPayment(principal: number, interestRate: number, years: number): string {
    if (principal <= 0) return '0.00';
    const monthlyRate = (interestRate / 100) / 12;
    const numberOfPayments = years * 12;
    let monthlyPayment = 0;

    if (monthlyRate > 0) {
        monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    } else {
        monthlyPayment = principal / numberOfPayments;
    }

    // Format with commas and 2 decimals
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(monthlyPayment);
}
