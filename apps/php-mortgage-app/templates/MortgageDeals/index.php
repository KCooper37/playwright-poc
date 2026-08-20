<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mortgage Calculator POC - PHP</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap" rel="stylesheet">
    <style>
        :root {
            --primary: #6366f1;
            --primary-hover: #4f46e5;
            --bg-color: #0f172a;
            --card-bg: rgba(30, 41, 59, 0.7);
            --text-main: #f8fafc;
            --text-muted: #cbd5e1;
            --border-color: rgba(255, 255, 255, 0.1);
        }

        body { 
            font-family: 'Inter', sans-serif; 
            margin: 0; 
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%);
            color: var(--text-main);
        }

        .container {
            width: 100%;
            max-width: 520px;
            padding: 2.5rem;
            background: var(--card-bg);
            backdrop-filter: blur(16px);
            -webkit-backdrop-filter: blur(16px);
            border: 1px solid var(--border-color);
            border-radius: 24px;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
            animation: fadeIn 0.6s ease-out;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }

        h1 {
            margin-top: 0;
            margin-bottom: 1.5rem;
            font-size: 1.75rem;
            font-weight: 700;
            text-align: center;
            background: linear-gradient(to right, #818cf8, #c084fc);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }

        .presets {
            display: flex;
            gap: 0.5rem;
            margin-bottom: 1.5rem;
            justify-content: center;
        }

        .preset-btn {
            background: rgba(99, 102, 241, 0.15);
            border: 1px solid rgba(99, 102, 241, 0.3);
            color: #818cf8;
            padding: 0.4rem 0.8rem;
            border-radius: 8px;
            font-size: 0.75rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s ease;
        }

        .preset-btn:hover {
            background: rgba(99, 102, 241, 0.3);
            border-color: #818cf8;
            transform: translateY(-1px);
        }

        .form-group { margin-bottom: 1.25rem; }
        
        .label-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 0.5rem;
        }

        label { 
            font-size: 0.875rem;
            font-weight: 600;
            color: var(--text-muted);
            transition: color 0.3s;
        }

        .badge {
            font-size: 0.75rem;
            font-weight: 600;
            background: rgba(129, 140, 248, 0.2);
            color: #818cf8;
            padding: 0.2rem 0.5rem;
            border-radius: 6px;
        }

        .form-group:focus-within label {
            color: #818cf8;
        }

        input { 
            width: 100%; 
            padding: 0.875rem 1rem; 
            box-sizing: border-box; 
            background: rgba(15, 23, 42, 0.6);
            border: 1px solid var(--border-color);
            border-radius: 12px;
            color: var(--text-main);
            font-size: 1rem;
            font-family: inherit;
            transition: all 0.3s ease;
        }

        input:focus {
            outline: none;
            border-color: var(--primary);
            box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
            background: rgba(15, 23, 42, 0.8);
        }

        .button-group {
            display: flex;
            gap: 0.75rem;
            margin-top: 0.5rem;
        }

        .btn-main { 
            flex: 2;
            padding: 1rem; 
            cursor: pointer; 
            background: linear-gradient(135deg, var(--primary) 0%, #8b5cf6 100%);
            color: white; 
            border: none; 
            border-radius: 12px;
            font-size: 1rem; 
            font-weight: 600;
            font-family: inherit;
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(99, 102, 241, 0.3);
        }

        .btn-main:hover { 
            transform: translateY(-2px);
            box-shadow: 0 8px 25px rgba(99, 102, 241, 0.4);
            filter: brightness(1.1);
        }

        .btn-secondary {
            flex: 1;
            padding: 1rem;
            cursor: pointer;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid var(--border-color);
            color: var(--text-muted);
            border-radius: 12px;
            font-size: 1rem;
            font-weight: 600;
            font-family: inherit;
            transition: all 0.3s ease;
        }

        .btn-secondary:hover {
            background: rgba(255, 255, 255, 0.1);
            color: white;
        }

        #result-container { 
            margin-top: 1.5rem; 
            padding: 1.25rem; 
            border-radius: 12px;
            background: rgba(99, 102, 241, 0.1);
            border: 1px solid rgba(99, 102, 241, 0.2);
            text-align: center;
            font-size: 1.25rem;
            font-weight: 600;
            color: #818cf8;
            opacity: 0;
            transform: translateY(10px);
            transition: all 0.4s ease;
        }

        #result-container.show {
            opacity: 1;
            transform: translateY(0);
        }

        .error { 
            background: rgba(239, 68, 68, 0.1) !important;
            border-color: rgba(239, 68, 68, 0.2) !important;
            color: #f87171 !important;
        }
    </style>
</head>
<body>
    <main class="container">
        <h1>PHP Mortgage Calculator</h1>

        <div class="presets">
            <button type="button" class="preset-btn" data-testid="preset-starter" onclick="loadPreset(350000, 70000, 4.8, 25)">Starter ($350k)</button>
            <button type="button" class="preset-btn" data-testid="preset-luxury" onclick="loadPreset(1200000, 300000, 5.5, 30)">Luxury ($1.2M)</button>
            <button type="button" class="preset-btn" data-testid="preset-rapid" onclick="loadPreset(400000, 100000, 4.2, 15)">Rapid Payoff (15y)</button>
        </div>

        <form id="mortgage-form">
            <div class="form-group">
                <div class="label-row">
                    <label for="property-value">Property Value ($)</label>
                </div>
                <input type="number" id="property-value" data-testid="input-property-value" required min="0" step="0.01" placeholder="e.g. 500000" oninput="updateBadge()">
            </div>

            <div class="form-group">
                <div class="label-row">
                    <label for="down-payment">Down Payment ($)</label>
                    <span id="dp-badge" class="badge" data-testid="badge-down-payment-percent">0%</span>
                </div>
                <input type="number" id="down-payment" data-testid="input-down-payment" required min="0" step="0.01" placeholder="e.g. 100000" oninput="updateBadge()">
            </div>

            <div class="form-group">
                <div class="label-row">
                    <label for="interest-rate">Interest Rate (%)</label>
                </div>
                <input type="number" id="interest-rate" data-testid="input-interest-rate" required min="0" step="0.01" placeholder="e.g. 5.25">
            </div>

            <div class="form-group">
                <div class="label-row">
                    <label for="amortization">Amortization (Years)</label>
                </div>
                <input type="number" id="amortization" data-testid="input-amortization" required min="1" step="1" placeholder="e.g. 25">
            </div>

            <div class="button-group">
                <button type="submit" class="btn-main" data-testid="btn-calculate">Calculate Payment</button>
                <button type="button" class="btn-secondary" data-testid="btn-reset" onclick="resetForm()">Reset</button>
            </div>
        </form>

        <div id="result-container" data-testid="result-container"></div>

        <div id="save-deal-container" style="display: none; margin-top: 1.5rem; padding: 1.5rem; background: rgba(15, 23, 42, 0.8); border: 1px solid var(--primary); border-radius: 12px;">
            <h3 style="margin-top: 0; color: #818cf8; font-size: 1.1rem;">Save this Deal</h3>
            <div class="form-group">
                <label for="customer-name" style="display: block; margin-bottom: 0.5rem;">Customer Name</label>
                <input type="text" id="customer-name" data-testid="input-customer-name" placeholder="e.g. John Doe">
            </div>
            <div class="form-group" style="margin-top: 1rem;">
                <label for="customer-email" style="display: block; margin-bottom: 0.5rem;">Customer Email</label>
                <input type="email" id="customer-email" data-testid="input-customer-email" placeholder="e.g. john@example.com">
            </div>
            <button type="button" class="btn-main" style="width: 100%; margin-top: 1rem;" data-testid="btn-save-deal" onclick="saveDeal()">Save Deal & Get PDF</button>
        </div>
        
        <div style="text-align: center; margin-top: 2rem;">
            <button type="button" class="btn-secondary" data-testid="btn-view-deals" onclick="loadDeals()">View Recent Deals</button>
        </div>
        
        <div id="deals-table-container" style="margin-top: 1.5rem; display: none;">
            <table style="width: 100%; border-collapse: collapse; background: rgba(15, 23, 42, 0.6); border-radius: 12px; overflow: hidden;" data-testid="deals-table">
                <thead>
                    <tr style="background: rgba(99, 102, 241, 0.2); text-align: left;">
                        <th style="padding: 10px;">ID</th>
                        <th style="padding: 10px;">Customer</th>
                        <th style="padding: 10px;">Email</th>
                        <th style="padding: 10px;">Payment</th>
                    </tr>
                </thead>
                <tbody id="deals-table-body">
                </tbody>
            </table>
        </div>
    </main>

    <script>
        function updateBadge() {
            const pv = parseFloat(document.getElementById('property-value').value) || 0;
            const dp = parseFloat(document.getElementById('down-payment').value) || 0;
            const badge = document.getElementById('dp-badge');
            
            if (pv > 0 && dp > 0) {
                const pct = ((dp / pv) * 100).toFixed(1);
                badge.innerText = `${pct}% down`;
            } else {
                badge.innerText = '0% down';
            }
        }

        function loadPreset(pv, dp, ir, ay) {
            document.getElementById('property-value').value = pv;
            document.getElementById('down-payment').value = dp;
            document.getElementById('interest-rate').value = ir;
            document.getElementById('amortization').value = ay;
            updateBadge();
        }

        function resetForm() {
            document.getElementById('mortgage-form').reset();
            updateBadge();
            const resultContainer = document.getElementById('result-container');
            resultContainer.innerHTML = '';
            resultContainer.classList.remove('show', 'error');
            resultContainer.removeAttribute('data-deal-id');
            document.getElementById('save-deal-container').style.display = 'none';
            document.getElementById('customer-name').value = '';
            document.getElementById('customer-email').value = '';
        }

        document.getElementById('mortgage-form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const resultContainer = document.getElementById('result-container');
            resultContainer.innerHTML = 'Calculating...';
            resultContainer.classList.remove('error');
            resultContainer.classList.add('show');
            resultContainer.removeAttribute('data-deal-id');
            document.getElementById('save-deal-container').style.display = 'none';

            const payload = {
                property_value: parseFloat(document.getElementById('property-value').value),
                down_payment: parseFloat(document.getElementById('down-payment').value),
                interest_rate: parseFloat(document.getElementById('interest-rate').value),
                amortization_years: parseInt(document.getElementById('amortization').value, 10)
            };

            fetch('/mortgage-deals/calculate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(payload)
            })
            .then(response => response.json())
            .then(data => {
                if (data.status === 'success') {
                    resultContainer.innerHTML = `
                        <div>Estimated Monthly Payment: $${data.monthly_payment.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
                    `;
                    document.getElementById('save-deal-container').style.display = 'block';
                } else {
                    resultContainer.innerHTML = `Error: ${data.message || 'Calculation failed'}`;
                    resultContainer.classList.add('error');
                }
            })
            .catch(error => {
                console.error('Error:', error);
                resultContainer.innerHTML = 'An error occurred during calculation.';
                resultContainer.classList.add('error');
            });
        });

        function saveDeal() {
            const resultContainer = document.getElementById('result-container');
            
            const payload = {
                customer_name: document.getElementById('customer-name').value,
                customer_email: document.getElementById('customer-email').value,
                property_value: parseFloat(document.getElementById('property-value').value),
                down_payment: parseFloat(document.getElementById('down-payment').value),
                interest_rate: parseFloat(document.getElementById('interest-rate').value),
                amortization_years: parseInt(document.getElementById('amortization').value, 10)
            };

            if (!payload.customer_name || !payload.customer_email) {
                alert("Please enter Name and Email to save.");
                return;
            }

            fetch('/mortgage-deals/calculate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(payload)
            })
            .then(response => response.json())
            .then(data => {
                if (data.status === 'success' && data.saved) {
                    resultContainer.innerHTML = `
                        <div style="color: #4ade80;">Deal Saved Successfully!</div>
                        <div>Monthly Payment: $${data.monthly_payment.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
                        <a href="/mortgage-deals/pdf/${data.deal_id}" download data-testid="btn-download-pdf" style="display: inline-block; margin-top: 10px; padding: 6px 12px; background: #6366f1; color: white; border-radius: 6px; text-decoration: none; font-size: 0.875rem;">Download PDF Summary</a>
                    `;
                    resultContainer.setAttribute('data-deal-id', data.deal_id);
                    document.getElementById('save-deal-container').style.display = 'none';
                    loadDeals(); // Refresh table
                } else {
                    alert("Error saving deal.");
                }
            });
        }

        function loadDeals() {
            fetch('/mortgage-deals/list')
            .then(response => response.json())
            .then(data => {
                if (data.status === 'success') {
                    const tbody = document.getElementById('deals-table-body');
                    tbody.innerHTML = '';
                    data.data.forEach(deal => {
                        const tr = document.createElement('tr');
                        tr.innerHTML = `
                            <td style="padding: 10px; border-bottom: 1px solid rgba(255,255,255,0.1);">${deal.id}</td>
                            <td style="padding: 10px; border-bottom: 1px solid rgba(255,255,255,0.1);">${deal.customer_name || 'N/A'}</td>
                            <td style="padding: 10px; border-bottom: 1px solid rgba(255,255,255,0.1);">${deal.customer_email || 'N/A'}</td>
                            <td style="padding: 10px; border-bottom: 1px solid rgba(255,255,255,0.1);">$${parseFloat(deal.monthly_payment).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
                        `;
                        tbody.appendChild(tr);
                    });
                    document.getElementById('deals-table-container').style.display = 'block';
                }
            })
            .catch(error => console.error('Error loading deals:', error));
        }
    </script>
</body>
</html>
