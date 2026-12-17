import "./ReceiptModal.css";

function ReceiptModal({
  order,
  onClose
}) {

  if (!order) return null;

  const subtotal =
    order.items.reduce(
      (sum, item) =>
        sum + item.price * item.qty,
      0
    );

  const tax = subtotal * 0.16;

  const grandTotal =
    subtotal + tax;

  return (

    <div className="receipt-overlay"
        onClick={onClose}
    >

      <div className="receipt-modal"
        onClick={(e) => e.stopPropagation()}
      >

        <button
          className="close-btn"
          onClick={onClose}
        >
          ✕
        </button>

        <h1>
          TradePulse Retailer Receipt
        </h1>

        <h2>
          Retailer: TradePulse Smart Retail
        </h2>

        <p>
          Address: 100 TradePulse Ave,
          Bungoma, Kenya
        </p>

        <p>
          Order ID: {order.id}
          {" | "}
          Client: {order.customer}
          {" | "}
          Status: {order.status}
        </p>

        <p>
          Delivery Address:
          {" "}
          {order.address}
        </p>

        <table>

          <thead>
            <tr>
              <th>Item</th>
              <th>Brand</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Subtotal</th>
            </tr>
          </thead>

          <tbody>

            {order.items.map(
              (item, index) => (

              <tr key={index}>
                <td>{item.item}</td>
                <td>{item.brand}</td>
                <td>{item.qty}</td>
                <td>{item.price}</td>
                <td>
                  {item.price * item.qty}
                </td>
              </tr>

            ))}

          </tbody>

        </table>

        <div className="totals">

          <p>
            Total: {subtotal}
          </p>

          <p>
            Tax (16%):
            {" "}
            {tax.toFixed(2)}
          </p>

          <h3>
            Grand Total:
            {" "}
            {grandTotal.toFixed(2)}
          </h3>

        </div>

        <button
          className="print-btn"
          onClick={() =>
            window.print()
          }
        >
          Print Receipt
        </button>

      </div>

    </div>
  );
}

export default ReceiptModal;