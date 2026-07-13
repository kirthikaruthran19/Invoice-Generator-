import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function generatePDF(
  invoiceNumber,
  invoiceDate,
  clientName,
  clientAddress,
  invoiceItems,
  subtotal,
  totalGST,
  grandTotal
) {
  const doc = new jsPDF("p", "mm", "a4");

  // ---------- Header ----------
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("INVOICE", 14, 20);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);

  doc.text(`Invoice No : ${invoiceNumber}`, 14, 32);
  doc.text(`Invoice Date : ${invoiceDate}`, 14, 39);

  // ---------- Client ----------
  doc.setFont("helvetica", "bold");
  doc.text("Bill To", 14, 55);

  doc.setFont("helvetica", "normal");
  doc.text(clientName || "-", 14, 63);
  doc.text(clientAddress || "-", 14, 70);

  // ---------- Table ----------
  const rows = invoiceItems.map((item) => [
    item.description,
    item.quantity.toString(),
    item.price.toFixed(2),
    item.category,
    (item.quantity * item.price).toFixed(2),
  ]);

  autoTable(doc, {
    startY: 80,

    head: [[
      "Description",
      "Qty",
      "Price",
      "Category",
      "Total",
    ]],

    body: rows,

    theme: "grid",

    styles: {
      font: "helvetica",
      fontSize: 10,
      cellPadding: 3,
      halign: "center",
      valign: "middle",
    },

    headStyles: {
      fillColor: [37, 99, 235],
      textColor: 255,
      fontStyle: "bold",
      halign: "center",
    },

    columnStyles: {
      0: {
        cellWidth: 70,
        halign: "left",
      },

      1: {
        cellWidth: 20,
      },

      2: {
        cellWidth: 30,
      },

      3: {
        cellWidth: 35,
      },

      4: {
        cellWidth: 30,
      },
    },
  });

  // ---------- Totals ----------
  const finalY = doc.lastAutoTable.finalY + 15;

  const right = 195;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);

  doc.text(
    `Subtotal : Rs. ${subtotal.toFixed(2)}`,
    right,
    finalY,
    { align: "right" }
  );

  doc.text(
    `GST : Rs. ${totalGST.toFixed(2)}`,
    right,
    finalY + 8,
    { align: "right" }
  );

  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);

  doc.text(
    `Grand Total : Rs. ${grandTotal.toFixed(2)}`,
    right,
    finalY + 20,
    { align: "right" }
  );

  // ---------- Footer ----------
  doc.setDrawColor(200);
  doc.line(14, 275, 196, 275);

  doc.setFontSize(10);
  doc.setFont("helvetica", "italic");

  doc.text(
    "Thank you for your business!",
    105,
    283,
    {
      align: "center",
    }
  );

  doc.save(`Invoice-${invoiceNumber}.pdf`);
}

export default generatePDF;