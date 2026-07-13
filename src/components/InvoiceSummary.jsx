function InvoiceSummary({
  invoiceNumber,
  invoiceDate,
  clientName,
  clientAddress,
  subtotal,
  totalGST,
  grandTotal,
}) {
  return (
    <section className="invoice-summary">

      <h2 className="summary-title">
        Invoice Summary
      </h2>

      <div className="summary-grid">

        <div className="summary-item">
          <span className="summary-label">Invoice Number</span>
          <span className="summary-value">
            {invoiceNumber || "-"}
          </span>
        </div>

        <div className="summary-item">
          <span className="summary-label">Invoice Date</span>
          <span className="summary-value">
            {invoiceDate || "-"}
          </span>
        </div>

        <div className="summary-item">
          <span className="summary-label">Client Name</span>
          <span className="summary-value">
            {clientName || "-"}
          </span>
        </div>

        <div className="summary-item">
          <span className="summary-label">Client Address</span>
          <span className="summary-value">
            {clientAddress || "-"}
          </span>
        </div>

      </div>

      <div className="summary-total">

        <div className="summary-row">
          <span>Subtotal</span>
          <span>₹ {subtotal.toFixed(2)}</span>
        </div>

        <div className="summary-row">
          <span>Total GST</span>
          <span>₹ {totalGST.toFixed(2)}</span>
        </div>

        <div className="summary-divider"></div>

        <div className="summary-grand-total">
          <span>Grand Total</span>
          <span>₹ {grandTotal.toFixed(2)}</span>
        </div>

      </div>

    </section>
  );
}

export default InvoiceSummary;