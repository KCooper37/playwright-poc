import mysql from 'mysql2/promise';

export class DbHelper {
    private connectionOptions = {
        host: process.env.DB_HOST || '127.0.0.1',
        port: parseInt(process.env.DB_PORT || '3306', 10),
        user: process.env.DB_USER || 'cmi_user',
        password: process.env.DB_PASS || 'cmi_password',
        database: process.env.DB_NAME || 'cmi_poc'
    };

    private async getConnection() {
        return await mysql.createConnection(this.connectionOptions);
    }

    async getDealById(id: number) {
        const connection = await this.getConnection();
        try {
            const [rows] = await connection.execute('SELECT * FROM mortgage_deals WHERE id = ?', [id]);
            return (rows as any[])[0] || null;
        } finally {
            await connection.end();
        }
    }

    async truncateDealsTable(): Promise<void> {
        const connection = await this.getConnection();
        try {
            await connection.execute('TRUNCATE TABLE mortgage_deals');
        } finally {
            await connection.end();
        }
    }

    async seedData(deal: any): Promise<void> {
        const connection = await this.getConnection();
        try {
            const query = `
                INSERT INTO mortgage_deals (customer_name, customer_email, property_value, down_payment, interest_rate, amortization_years, monthly_payment)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            `;
            const values = [
                deal.customer_name || null,
                deal.customer_email || null,
                deal.property_value,
                deal.down_payment,
                deal.interest_rate,
                deal.amortization_years,
                deal.monthly_payment
            ];
            await connection.execute(query, values);
        } finally {
            await connection.end();
        }
    }
}
