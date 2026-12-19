import React, { useState } from "react";

export default function DynamicTable() {
  const [rows, setRows] = useState([
    {
      id: Date.now(),
      name: "Laptop",
      quantity: 2,
      price: 50000,
    },
  ]);

  // Add New Row
  const addRow = () => {
    const newRow = {
      id: Date.now(),
      name: "",
      quantity: 1,
      price: 0,
    };

    setRows([...rows, newRow]);
  };

  // Delete Row
  const deleteRow = (id) => {
    const updatedRows = rows.filter((row) => row.id !== id);
    setRows(updatedRows);
  };

  // Clear All Rows
  const clearTable = () => {
    setRows([]);
  };

  // Handle Input Change
  const handleChange = (id, field, value) => {
    const updatedRows = rows.map((row) =>
      row.id === id
        ? {
            ...row,
            [field]: value,
          }
        : row
    );

    setRows(updatedRows);
  };

  return (
    <div style={styles.container}>
      <h2>Dynamic React Table</h2>

      <div style={styles.buttonContainer}>
        <button onClick={addRow} style={styles.addButton}>
          Add Row
        </button>

        <button onClick={clearTable} style={styles.clearButton}>
          Clear Table
        </button>
      </div>

      <table style={styles.table}>
        <thead>
          <tr>
            <th>Row No</th>
            <th>Product Name</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {rows.length > 0 ? (
            rows.map((row, index) => (
              <tr key={row.id}>
                {/* Dynamic Row Number */}
                <td>{index + 1}</td>

                <td>
                  <input
                    type="text"
                    placeholder="Enter Product"
                    value={row.name}
                    onChange={(e) =>
                      handleChange(row.id, "name", e.target.value)
                    }
                    style={styles.input}
                  />
                </td>

                <td>
                  <input
                    type="number"
                    value={row.quantity}
                    onChange={(e) =>
                      handleChange(row.id, "quantity", e.target.value)
                    }
                    style={styles.input}
                  />
                </td>

                <td>
                  <input
                    type="number"
                    value={row.price}
                    onChange={(e) =>
                      handleChange(row.id, "price", e.target.value)
                    }
                    style={styles.input}
                  />
                </td>

                <td>
                  <button
                    onClick={() => deleteRow(row.id)}
                    style={styles.deleteButton}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={styles.emptyMessage}>
                No rows available. Add a new row.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    fontFamily: "Arial",
  },

  buttonContainer: {
    display: "flex",
    gap: "10px",
    marginBottom: "15px",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  input: {
    width: "100%",
    padding: "8px",
  },

  addButton: {
    padding: "10px 15px",
    backgroundColor: "green",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },

  clearButton: {
    padding: "10px 15px",
    backgroundColor: "orange",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },

  deleteButton: {
    padding: "8px 12px",
    backgroundColor: "red",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },

  emptyMessage: {
    textAlign: "center",
    padding: "15px",
    color: "gray",
  },
};