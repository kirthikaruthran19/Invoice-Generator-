function calculateTotals(invoiceItems, taxRates) {
  let subtotal = 0;
  let totalGST = 0;

  invoiceItems.forEach((item) => {
    const itemTotal = item.quantity * item.price;

    subtotal += itemTotal;

    const taxRate = taxRates[item.category] || 0;

    totalGST += itemTotal * taxRate;
  });

  const grandTotal = subtotal + totalGST;

  return {
    subtotal,
    totalGST,
    grandTotal,
  };
}

export default calculateTotals;