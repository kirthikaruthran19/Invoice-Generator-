import { useState, useEffect } from "react";

import InvoiceHeader from "./components/InvoiceHeader";
import ClientDetails from "./components/ClientDetails";
import InvoiceTable from "./components/InvoiceTable";
import Totals from "./components/Totals";
import InvoiceSummary from "./components/InvoiceSummary";

import calculateTotals from "./utils/calculateTotals";
import generatePDF from "./utils/generatePDF";

import { ToastContainer, toast } from "react-toastify";

import "./styles/App.css";
import "./styles/Invoice.css";
import "./styles/Table.css";
import "./styles/Summary.css";
import "./styles/Responsive.css";
import "react-toastify/dist/ReactToastify.css";

function App() {

  // ============================
  // Tax Rates
  // ============================

  const taxRates = {
    general: 0.18,
    materials: 0.28,
    services: 0.12,
  };

  // ============================
  // Generate Invoice Number
  // ============================

  const generateInvoiceNumber = () => {
    const now = new Date();

    const year = now.getFullYear();

    const month = String(now.getMonth() + 1).padStart(2, "0");

    const day = String(now.getDate()).padStart(2, "0");

    const random = Math.floor(1000 + Math.random() * 9000);

    return `INV-${year}${month}${day}-${random}`;
  };

  // ============================
  // States
  // ============================

  const [invoiceNumber, setInvoiceNumber] = useState(
    generateInvoiceNumber()
  );

  const [invoiceDate, setInvoiceDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [clientName, setClientName] = useState("");

  const [clientAddress, setClientAddress] = useState("");

  const [invoiceItems, setInvoiceItems] = useState([
    {
      id: Date.now(),
      description: "",
      quantity:"",
      price: "",
      category: "general",
      autoDetected: false,
    },
  ]);

  const [subtotal, setSubtotal] = useState(0);

  const [totalGST, setTotalGST] = useState(0);

  const [grandTotal, setGrandTotal] = useState(0);

  // ============================
  // Calculate Totals
  // ============================

  useEffect(() => {
    const totals = calculateTotals(invoiceItems, taxRates);

    setSubtotal(totals.subtotal);

    setTotalGST(totals.totalGST);

    setGrandTotal(totals.grandTotal);

  }, [invoiceItems]);

  // ============================
  // Load Saved Invoice
  // ============================

  useEffect(() => {

    const savedInvoice =
      localStorage.getItem("invoiceData");

    if (savedInvoice) {

      const data = JSON.parse(savedInvoice);

      setInvoiceNumber(
        data.invoiceNumber || generateInvoiceNumber()
      );

      setInvoiceDate(
        data.invoiceDate ||
        new Date().toISOString().split("T")[0]
      );

      setClientName(data.clientName || "");

      setClientAddress(data.clientAddress || "");

      if (data.invoiceItems?.length) {
        setInvoiceItems(data.invoiceItems);
      }

    }

  }, []);

  // ============================
  // Save Invoice
  // ============================

  useEffect(() => {

    localStorage.setItem(
      "invoiceData",

      JSON.stringify({

        invoiceNumber,

        invoiceDate,

        clientName,

        clientAddress,

        invoiceItems,

      })

    );

  }, [

    invoiceNumber,

    invoiceDate,

    clientName,

    clientAddress,

    invoiceItems,

  ]);

  // ============================
  // Reset Invoice
  // ============================

  const resetInvoice = () => {

    setInvoiceNumber(
      generateInvoiceNumber()
    );

    setInvoiceDate(
      new Date().toISOString().split("T")[0]
    );

    setClientName("");

    setClientAddress("");

    setInvoiceItems([
      {
        id: Date.now(),
        description: "",
        quantity: 1,
        price: 0,
        category: "general",
        autoDetected: false,
      },
    ]);

    localStorage.removeItem("invoiceData");

    toast.success("Invoice reset successfully.");

  };

  // ============================
  // Validation
  // ============================

  const validateInvoice = () => {

    if (!invoiceNumber.trim()) {
      toast.error("Please enter Invoice Number.");
      return false;
    }

    if (!invoiceDate) {
      toast.error("Please select Invoice Date.");
      return false;
    }

    if (!clientName.trim()) {
      toast.error("Please enter Client Name.");
      return false;
    }

    if (!clientAddress.trim()) {
      toast.error("Please enter Client Address.");
      return false;
    }

    for (const item of invoiceItems) {

      if (!item.description.trim()) {
        toast.error("Please enter Item Description.");
        return false;
      }

      if (item.quantity <= 0) {
        toast.error("Quantity must be greater than 0.");
        return false;
      }

      if (item.price < 0) {
        toast.error("Price cannot be negative.");
        return false;
      }

    }

    return true;

  };

  // ============================
  // Export PDF
  // ============================

  const handleExportPDF = () => {

    if (!validateInvoice()) return;

    generatePDF(
      invoiceNumber,
      invoiceDate,
      clientName,
      clientAddress,
      invoiceItems,
      subtotal,
      totalGST,
      grandTotal
    );

    toast.success("Invoice exported successfully.");

  };

  return (

    <main className="invoice-container">

      <h1 className="page-title">
        Invoice Generator
      </h1>

      <InvoiceHeader
  invoiceNumber={invoiceNumber}
  invoiceDate={invoiceDate}
  setInvoiceDate={setInvoiceDate}
/>

      <ClientDetails
        clientName={clientName}
        setClientName={setClientName}
        clientAddress={clientAddress}
        setClientAddress={setClientAddress}
      />

      <InvoiceTable
        invoiceItems={invoiceItems}
        setInvoiceItems={setInvoiceItems}
        taxRates={taxRates}
      />

      <Totals
        subtotal={subtotal}
        totalGST={totalGST}
        grandTotal={grandTotal}
      />

      <div className="button-area">

        <button
          className="primary-btn"
          onClick={handleExportPDF}
        >
          Export as PDF
        </button>

        <button
          className="secondary-btn"
          onClick={resetInvoice}
        >
          Reset Invoice
        </button>

      </div>

      <InvoiceSummary
        invoiceNumber={invoiceNumber}
        invoiceDate={invoiceDate}
        clientName={clientName}
        clientAddress={clientAddress}
        subtotal={subtotal}
        totalGST={totalGST}
        grandTotal={grandTotal}
      />

      <ToastContainer
        position="top-right"
        autoClose={3000}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="colored"
      />

    </main>

  );
}

export default App;