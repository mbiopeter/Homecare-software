import React, { useState } from 'react';
import { ArrowDownCircle, Calendar, CreditCard, Printer, FileText } from 'lucide-react';
import DataTable from '../../../components/Table'

const ClientBillingSection = () => {
  // Sample data - in a real app this would come from props or API
  const [client, setClient] = useState({
    name: "Eleanor Johnson",
    billingCycle: "Monthly",
    insuranceCoverage: "Medicare Part B",
    coPayAmount: "$25.00",
    billingContactName: "Robert Johnson (Son)",
    billingContactPhone: "(555) 123-4567",
    invoices: [
      { id: 1, date: "2025-03-01", amount: "$450.00", status: "Paid", paidDate: "2025-03-05", action: true },
      { id: 2, date: "2025-02-01", amount: "$450.00", status: "Paid", paidDate: "2025-02-07", action: true },
      { id: 3, date: "2025-04-01", amount: "$450.00", status: "Pending", paidDate: null, action: true },
      { id: 4, date: "2025-01-01", amount: "$450.00", status: "Overdue", paidDate: null, action: true }
    ]
  });

  // Function to format date
  const formatDate = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  // Prepare data for DataTable
  const invoiceData = client.invoices.map(invoice => ({
    ...invoice,
    date: formatDate(invoice.date),
    paidDate: formatDate(invoice.paidDate)
  }));

  // Define columns for DataTable
  const columns = [
    { accessor: "date", Header: "Invoice Date" },
    { accessor: "amount", Header: "Amount" },
    { accessor: "status", Header: "Status" },
    { accessor: "paidDate", Header: "Paid Date" },
    { accessor: "action", Header: "Action" }
  ];

  // Handle print payment history
  const handlePrintPaymentHistory = () => {
    const printContent = document.createElement('div');
    printContent.innerHTML = `
      <h1>${client.name} - Payment History</h1>
      <table border="1" cellpadding="8" style="border-collapse: collapse; width: 100%;">
        <thead>
          <tr>
            <th>Invoice Date</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Paid Date</th>
          </tr>
        </thead>
        <tbody>
          ${client.invoices.map(invoice => `
            <tr>
              <td>${formatDate(invoice.date)}</td>
              <td>${invoice.amount}</td>
              <td>${invoice.status}</td>
              <td>${formatDate(invoice.paidDate)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Payment History - ${client.name}</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; }
            h1 { font-size: 18px; margin-bottom: 20px; }
            table { width: 100%; border-collapse: collapse; }
            th, td { padding: 8px; text-align: left; border: 1px solid #ddd; }
            th { background-color: #f2f2f2; }
          </style>
        </head>
        <body>
          ${printContent.innerHTML}
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  return (
    <div className="overflow-auto" style={{ maxHeight: '100vh' }}>
      <div className="bg-white rounded-lg shadow-md p-4 max-full px-8 overflow-hidden mx-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center">
            <CreditCard className="mr-2" /> Billing
          </h2>
          <button 
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center text-sm font-medium"
            onClick={handlePrintPaymentHistory}
          >
            <Printer className="w-4 h-4 mr-1" /> Print Payment History
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {/* Billing Cycle */}
          <div className="bg-gray-50 p-4 rounded-md">
            <h3 className="text-sm font-medium text-gray-500 mb-1">Billing Cycle</h3>
            <div className="flex items-center">
              <Calendar className="w-5 h-5 text-blue-600 mr-2" />
              <p className="text-gray-800 font-medium" style={{ fontSize: '13px' }}>{client.billingCycle}</p>
            </div>
          </div>

          {/* Insurance Coverage */}
          <div className="bg-gray-50 p-4 rounded-md">
            <h3 className="text-sm font-medium text-gray-500 mb-1">Insurance Coverage</h3>
            <div className="flex items-center">
              <FileText className="w-5 h-5 text-blue-600 mr-2" />
              <p className="text-gray-800 font-medium" style={{ fontSize: '13px' }}>{client.insuranceCoverage}</p>
            </div>
          </div>

          {/* Co-Pay Information */}
          <div className="bg-gray-50 p-4 rounded-md">
            <h3 className="text-sm font-medium text-gray-500 mb-1">Co-Pay Amount</h3>
            <div className="flex items-center">
              <CreditCard className="w-5 h-5 text-blue-600 mr-2" />
              <p className="text-gray-800 font-medium" style={{ fontSize: '13px' }}>{client.coPayAmount} per visit</p>
            </div>
          </div>

          {/* Billing Contact */}
          <div className="bg-gray-50 p-4 rounded-md">
            <h3 className="text-sm font-medium text-gray-500 mb-1">Billing Contact</h3>
            <div className="flex items-center">
              <ArrowDownCircle className="w-5 h-5 text-blue-600 mr-2" />
              <div>
                <p className="text-gray-800 font-medium" style={{ fontSize: '13px' }}>{client.billingContactName}</p>
                <p className="text-gray-600" style={{ fontSize: '13px' }}>{client.billingContactPhone}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Invoices Section - Replaced with DataTable */}
        <div className="mt-1 pb-5">
          <h3 className="text-lg font-semibold text-gray-800 mb-1.5">Invoices</h3>
          <div className="overflow-auto" style={{ height: 'calc(70vh - 280px)' }}>
            <DataTable 
              columns={columns} 
              data={invoiceData} 
              pageName='invoices'
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientBillingSection;
