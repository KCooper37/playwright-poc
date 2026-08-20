<?php
declare(strict_types=1);

namespace App\Controller;

class MortgageDealsController extends AppController
{
    public function index()
    {
        $this->viewBuilder()->disableAutoLayout();
    }

    public function calculate()
    {
        $this->request->allowMethod(['post']);
        
        $data = $this->request->getData();
        
        if (!isset($data['property_value'], $data['down_payment'], $data['interest_rate'], $data['amortization_years'])) {
            return $this->response->withType('application/json')
                ->withStatus(400)
                ->withStringBody(json_encode(['status' => 'error', 'message' => 'Missing required fields']));
        }

        $propertyValue = (float) $data['property_value'];
        $downPayment = (float) $data['down_payment'];
        $interestRate = (float) $data['interest_rate'];
        $amortizationYears = (int) $data['amortization_years'];

        $principal = $propertyValue - $downPayment;

        if ($principal <= 0) {
            return $this->response->withType('application/json')
                ->withStatus(400)
                ->withStringBody(json_encode(['status' => 'error', 'message' => 'Down payment must be less than property value']));
        }

        $monthlyRate = ($interestRate / 100) / 12;
        $numberOfPayments = $amortizationYears * 12;

        if ($monthlyRate > 0) {
            $monthlyPayment = $principal * ($monthlyRate * pow(1 + $monthlyRate, $numberOfPayments)) / (pow(1 + $monthlyRate, $numberOfPayments) - 1);
        } else {
            $monthlyPayment = $principal / $numberOfPayments;
        }

        $monthlyPayment = round($monthlyPayment, 2);

        // Only save the deal if customer details are provided
        if (!empty($data['customer_name']) && !empty($data['customer_email'])) {
            $mortgageDeals = $this->fetchTable('MortgageDeals');
            $deal = $mortgageDeals->newEmptyEntity();
            $deal->property_value = $propertyValue;
            $deal->down_payment = $downPayment;
            $deal->interest_rate = $interestRate;
            $deal->amortization_years = $amortizationYears;
            $deal->monthly_payment = $monthlyPayment;
            $deal->customer_name = $data['customer_name'];
            $deal->customer_email = $data['customer_email'];
            
            if ($mortgageDeals->save($deal)) {
                return $this->response->withType('application/json')
                    ->withStringBody(json_encode([
                        'status' => 'success',
                        'monthly_payment' => $monthlyPayment,
                        'deal_id' => $deal->id,
                        'saved' => true
                    ]));
            }
            return $this->response->withType('application/json')
                ->withStatus(500)
                ->withStringBody(json_encode(['status' => 'error', 'message' => 'Failed to save deal', 'errors' => $deal->getErrors()]));
        }

        // Just return the calculation if no customer info provided
        return $this->response->withType('application/json')
            ->withStringBody(json_encode([
                'status' => 'success',
                'monthly_payment' => $monthlyPayment,
                'saved' => false
            ]));
    }

    public function list()
    {
        $this->request->allowMethod(['get']);

        $mortgageDeals = $this->fetchTable('MortgageDeals');
        $deals = $mortgageDeals->find('all')->all();

        return $this->response->withType('application/json')
            ->withStringBody(json_encode(['status' => 'success', 'data' => $deals]));
    }

    public function exportPdf($id)
    {
        $mortgageDeals = $this->fetchTable('MortgageDeals');
        $deal = $mortgageDeals->get($id);

        $html = "
        <html>
        <head>
            <style>
                body { font-family: sans-serif; padding: 20px; }
                h1 { color: #4f46e5; }
                .deal-info { margin-top: 20px; line-height: 1.6; }
                .highlight { font-weight: bold; color: #1e1b4b; }
            </style>
        </head>
        <body>
            <h1>Mortgage Deal Summary</h1>
            <p>Deal ID: <span class='highlight'>#{$deal->id}</span></p>
            <div class='deal-info'>
                <p>Property Value: <span class='highlight'>$" . number_format((float)$deal->property_value, 2) . "</span></p>
                <p>Down Payment: <span class='highlight'>$" . number_format((float)$deal->down_payment, 2) . "</span></p>
                <p>Interest Rate: <span class='highlight'>{$deal->interest_rate}%</span></p>
                <p>Amortization: <span class='highlight'>{$deal->amortization_years} years</span></p>
                <hr>
                <h2>Calculated Monthly Payment: <span class='highlight'>$" . number_format((float)$deal->monthly_payment, 2) . "</span></h2>
            </div>
        </body>
        </html>
        ";

        $dompdf = new \Dompdf\Dompdf();
        $dompdf->loadHtml($html);
        $dompdf->setPaper('A4', 'portrait');
        $dompdf->render();

        return $this->response->withType('application/pdf')
            ->withHeader('Content-Disposition', 'attachment; filename="mortgage-deal-' . $id . '.pdf"')
            ->withStringBody($dompdf->output());
    }
}
