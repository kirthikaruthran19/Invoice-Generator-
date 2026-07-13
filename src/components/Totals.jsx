function Totals({
  subtotal,
  totalGST,
  grandTotal,
}) {
  return (
    <section className="totals-section">

      <div className="totals-card">

        <h2 className="totals-title">
          Invoice Total
        </h2>

        <div className="total-row">
          <span>Subtotal</span>
          <span>₹ {subtotal.toFixed(2)}</span>
        </div>

        <div className="total-row">
          <span>Total GST</span>
          <span>₹ {totalGST.toFixed(2)}</span>
        </div>

        <div className="total-divider"></div>

        <div className="grand-total-row">
          <span>Grand Total</span>
          <span>₹ {grandTotal.toFixed(2)}</span>
        </div>

      </div>
    </section>
  );
}

export default Totals;