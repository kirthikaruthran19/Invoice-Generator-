import ItemRow from "./ItemRow";
import autoDetectCategory from "../utils/autoDetectCategory";

function InvoiceTable({
    invoiceItems,
    setInvoiceItems,
    taxRates,
}) {

    // Add New Item
    const addItem = () => {
        setInvoiceItems([
            ...invoiceItems,
            {
                id: Date.now(),
                description: "",
                quantity: "",
                price: "",
                category: "general",
                autoDetected: false,
            }
        ]);
    };

    // Remove Item
    const removeItem = (id) => {
        setInvoiceItems(
            invoiceItems.filter((item) => item.id !== id)
        );
    };

    // Update Item
    const updateItem = (id, field, value) => {
        setInvoiceItems((prevItems) =>
            prevItems.map((item) => {
                if (item.id !== id) return item;

                if (field === "description") {
                    const detectedCategory =
                        autoDetectCategory(value);

                    return {
                        ...item,
                        description: value,
                        category: detectedCategory,
                        autoDetected:
                            detectedCategory !== "general",
                    };
                }

                if (field === "category") {
                    return {
                        ...item,
                        category: value,
                        autoDetected: false,
                    };
                }

                return {
                    ...item,
                    [field]:
                        value === ""
                            ? ""
                            : Number(value),
                };
            })
        );
    };

    return (
        <section className="invoice-table">

            <h2 className="section-title">
                Invoice Items
            </h2>

            <div className="table-wrapper">

                <table>

                    <thead>

                        <tr>
                            <th>Description</th>
                            <th>Quantity</th>
                            <th>Price (₹)</th>
                            <th>Category</th>
                            <th>Total (₹)</th>
                            <th>Action</th>
                        </tr>

                    </thead>

                    <tbody>

                        {invoiceItems.length === 0 ? (

                            <tr>
                                <td colSpan="6" className="empty-table">
                                    No invoice items available.
                                </td>
                            </tr>

                        ) : (

                            invoiceItems.map((item) => (

                                <ItemRow
                                    key={item.id}
                                    item={item}
                                    updateItem={updateItem}
                                    removeItem={removeItem}
                                    taxRates={taxRates}
                                />

                            ))

                        )}

                    </tbody>

                </table>

            </div>

            <div className="table-buttons">

                <button
                    className="primary-btn"
                    onClick={addItem}
                >
                    Add New Item
                </button>

            </div>

        </section>
    );
}

export default InvoiceTable;