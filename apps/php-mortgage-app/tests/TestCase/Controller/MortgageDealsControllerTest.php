<?php
declare(strict_types=1);

namespace App\Test\TestCase\Controller;

use Cake\TestSuite\IntegrationTestTrait;
use Cake\TestSuite\TestCase;

class MortgageDealsControllerTest extends TestCase
{
    use IntegrationTestTrait;

    public function testCalculateEndpointMissingData(): void
    {
        $this->post('/mortgage-deals/calculate', [
            'property_value' => 500000
        ]);

        $this->assertResponseCode(400);
        $response = json_decode((string)$this->_response->getBody(), true);
        $this->assertEquals('error', $response['status']);
    }
}
