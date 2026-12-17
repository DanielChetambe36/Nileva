function PromotionTable({ promotions }) {

  return (
    <div className="promotion-table">

      <table>

        <thead>
          <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Products</th>
            <th>Discount</th>
            <th>Status</th>
            <th>Revenue</th>
          </tr>
        </thead>

        <tbody>

          {promotions.map((promo) => (

            <tr key={promo.id}>
              <td>{promo.name}</td>
              <td>{promo.type}</td>
              <td>{promo.products}</td>
              <td>{promo.discount}</td>
              <td>{promo.status}</td>
              <td>KES {promo.revenue}</td>
            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default PromotionTable;