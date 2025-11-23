'use client';

export default function PaymentPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Payments & Billing 💳</h2>
        <p className="mt-1 text-gray-600">Manage your invoices and payment history.</p>
      </div>

      {/* Outstanding Balance */}
      <div className="rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 p-8 text-white shadow-lg">
        <p className="text-indigo-100">Total Outstanding Balance</p>
        <h3 className="mt-2 text-4xl font-bold">$150.00</h3>
        <p className="mt-4 text-sm text-indigo-100">Due by Nov 30, 2023</p>
        <button className="mt-6 rounded-lg bg-white px-6 py-2 font-medium text-indigo-600 transition-colors hover:bg-indigo-50">
          Pay Now
        </button>
      </div>

      {/* Transaction History */}
      <div className="rounded-xl bg-white shadow-sm overflow-hidden">
        <div className="border-b border-gray-100 px-6 py-4">
          <h3 className="font-bold text-gray-800">Transaction History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-500">
            <thead className="bg-gray-50 text-xs uppercase text-gray-700">
              <tr>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Description</th>
                <th className="px-6 py-3">Amount</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Invoice</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {[
                { date: 'Nov 20, 2023', desc: 'Consultation - Dr. Sarah Wilson', amount: '$100.00', status: 'Paid' },
                { date: 'Nov 15, 2023', desc: 'Blood Test', amount: '$50.00', status: 'Pending' },
                { date: 'Nov 01, 2023', desc: 'General Checkup', amount: '$80.00', status: 'Paid' },
              ].map((tx, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-6 py-4">{tx.date}</td>
                  <td className="px-6 py-4 font-medium text-gray-900">{tx.desc}</td>
                  <td className="px-6 py-4">{tx.amount}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                      tx.status === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {tx.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-indigo-600 hover:text-indigo-900">Download</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
