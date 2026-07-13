function InvoiceHeader({
  invoiceNumber,
  invoiceDate,
  setInvoiceDate,
}) {
  return (
    <section className="invoice-header">

      <div className="input-group">
        <label>Invoice Number</label>

        <input
          type="text"
          value={invoiceNumber}
          readOnly
          className="readonly-input"
        />

        <small className="input-note">
          Invoice number is generated automatically.
        </small>
      </div>

      <div className="input-group">
        <label>Invoice Date</label>

        <input
          type="date"
          value={invoiceDate}
          onChange={(e) => setInvoiceDate(e.target.value)}
        />
      </div>

    </section>
  );
}

export default InvoiceHeader;