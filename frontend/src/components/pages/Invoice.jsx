// src/components/pages/Invoice.jsx
import Header from "../common/Header";
import Footer from "../common/Footer";

export default function Invoice() {
  const invoiceData = {
    number: "INV-088",
    payable: 32000,
    issueDate: "01/10/2025",
    dueDate: "15/10/2025",
    billedTo: {
      name: "Gaysorn Tower",
      address:
        "127 Ratchadamri Rd, Lumphini, Pathum Wan, Bangkok 10330, Thailand",
    },
    from: {
      name: "1MIN",
      address: "888 Salaya, Nakhon Pathom, Thailand, 73170",
      taxId: "00XXXXX1234X0XX",
    },
    item: {
      description: "Leica V-Lux 20",
      qty: 1,
      amount: 32000,
    },
  };

  const handleDownload = () => {
    const fileName = `Invoice_${invoiceData.number}.pdf`;
    alert(`Downloading ${fileName}... (PDF generation logic here)`);
    // TODO: You can later add jsPDF to generate and download a real PDF
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      <main className="flex-grow container mx-auto px-6 py-12">
        {/* Breadcrumb */}
        <p className="text-gray-500 text-sm mb-6">Home / Invoice</p>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-10">INVOICE</h1>

        {/* Invoice box */}
        <div className="bg-white shadow-md rounded-lg p-8 border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
            <div>
              <p className="font-semibold">
                Payable{" "}
                <span className="text-primary text-lg">
                  {invoiceData.payable.toLocaleString("en-US")}
                </span>
              </p>
              <p>Dues {invoiceData.dueDate}</p>
              <p>Issued {invoiceData.issueDate}</p>
              <p>Rwf. #{invoiceData.number}</p>
            </div>

            <div>
              <h2 className="font-semibold mb-1">Billed to</h2>
              <p>{invoiceData.billedTo.name}</p>
              <p className="text-gray-600 text-sm">{invoiceData.billedTo.address}</p>
            </div>

            <div>
              <h2 className="font-semibold mb-1">From</h2>
              <p>{invoiceData.from.name}</p>
              <p className="text-gray-600 text-sm">{invoiceData.from.address}</p>
              <p className="text-gray-600 text-sm">TAX ID {invoiceData.from.taxId}</p>
            </div>
          </div>

          {/* Item Table */}
          <table className="w-full text-left border-t border-gray-300">
            <thead>
              <tr className="border-b border-gray-300">
                <th className="py-3 text-gray-600">Item description</th>
                <th className="py-3 text-gray-600 text-center">Qty</th>
                <th className="py-3 text-gray-600 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-200">
                <td className="py-3 font-semibold">{invoiceData.item.description}</td>
                <td className="py-3 text-center">{invoiceData.item.qty}</td>
                <td className="py-3 text-right">
                  {invoiceData.item.amount.toLocaleString("en-US")}
                </td>
              </tr>
              <tr>
                <td></td>
                <td className="py-3 text-right font-semibold">Subtotal</td>
                <td className="py-3 text-right">
                  {invoiceData.item.amount.toLocaleString("en-US")}
                </td>
              </tr>
              <tr>
                <td></td>
                <td className="py-3 text-right font-semibold">Total (THB)</td>
                <td className="py-3 text-right text-primary font-bold">
                  {invoiceData.payable.toLocaleString("en-US")}
                </td>
              </tr>
            </tbody>
          </table>

          {/* Download Button */}
          <div className="mt-8 text-right">
            <button
              onClick={handleDownload}
              className="bg-black text-white px-6 py-3 rounded-md font-semibold hover:bg-gray-800 transition"
            >
              Download Invoice
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
