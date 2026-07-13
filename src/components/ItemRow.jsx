function ItemRow({
  item,
  updateItem,
  removeItem,
  taxRates,
}) {
  const quantity = Number(item.quantity) || 0;
  const price = Number(item.price) || 0;

  const itemTotal = quantity * price;

  return (
    <tr>
      <td>
        <input
          type="text"
          placeholder="Item Description"
          value={item.description}
          onChange={(e) =>
            updateItem(
              item.id,
              "description",
              e.target.value
            )
          }
        />
      </td>

      <td>
        <input
          type="number"
          min="1"
          placeholder="Qty"
          value={item.quantity}
          onChange={(e) =>
            updateItem(
              item.id,
              "quantity",
              e.target.value
            )
          }
        />
      </td>

      <td>
        <input
          type="number"
          min="0"
          step="0.01"
          placeholder="Price"
          value={item.price}
          onChange={(e) =>
            updateItem(
              item.id,
              "price",
              e.target.value
            )
          }
        />
      </td>

      <td>
        <select
          value={item.category}
          onChange={(e) =>
            updateItem(
              item.id,
              "category",
              e.target.value
            )
          }
        >
          {Object.keys(taxRates).map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        {item.autoDetected && (
          <small className="auto-text">
            Auto-detected
          </small>
        )}
      </td>

      <td className="total-cell">
        ₹ {itemTotal.toFixed(2)}
      </td>

      <td>
        <button
          type="button"
          className="delete-btn"
          onClick={() => removeItem(item.id)}
        >
          Remove
        </button>
      </td>
    </tr>
  );
}

export default ItemRow;