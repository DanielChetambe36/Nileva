import { useState, useRef } from "react";
import "./ListPage.css"
import demoStores from "../../data/demoStores";
function ListPage(){

    const [rows, setRow] = useState([]);

    // Add new row
  const addRow = () => {
    const newRow  = {
      id: Date.now(),
      name: "",
      quantity: 1,
      size: "",
      color: "",
      brand: "",
    };

    setRow([...rows, newRow]);
  };

    const deleteRow = (id) => {
        const updatedRows = rows.filter((row) => row.id !==id);
        setRow(updatedRows);
    };

    const handleChange = (id, field, value) => {
        const updatedRows = rows.map((row) => 
        row.id === id ? {...row, [field]: value} : row);
        setRow(updatedRows);
    }

    // Clear All Rows
  const clearTable = () => {
    setRow([]);
  };

  const state = { rows: [], selectedStoreId: null };
  function selectStore(id)
  { 
    state.selectedStoreId = id; 
    const store = demoStores.find(s=>s.id===id); 
    return store;
  }

  const shopsRef = useRef(null);
  
  const handleBuyNow = () => {
      shopsRef.current?.scrollIntoView({
        behavior: "smooth",
      });
    };
    
    return(
        <>
        <header className="app-header" role="banner">
            <div className="logo">
                <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64'><rect rx='12' width='64' height='64' fill='%230b74de'/><text x='50%' y='55%' font-size='28' font-family='Arial' fill='white' text-anchor='middle'>SR</text></rect></svg>" alt="SmartRetail Logo"></img>
                <div>
                    <div className="retail" style={{fontWeight:"30", color:"black"}}>SmartRetail</div>
                    <div className="muted">Shop smarter, faster</div>
                </div>
            </div>
            <div className="search-wrap">
                <input id="globalSearch" placeholder="Search products, categories or brands" aria-label="Search products" />
            </div>

            <div className="header-actions">
                <button className="icon-btn" title="View Cart">🛒 <span id="cartCount">0</span></button>
                <button className="icon-btn" title="Account">👤 Account</button>
            </div>
        </header>

        <nav className="site-nav" role="navigation" aria-label="Main navigation">
           <a href="#" className="active">Home</a>
           <a href="#mylist">MyList</a>
           <a href="#browse">Browse stores</a>
           <a href="#offers">Offers</a>
           <a href="#help">Help</a>
        </nav>

        <main className="container" role="main">
            <div className="steps" aria-live="polite">
                <div>
                
                <section id="section-list" className="card" aria-labelledby="listTitle">
                    <div className="section-title">
                    <h3 id="listTitle">Your shopping list</h3>
                    <div className="muted">Step 1 — create or edit your list</div>
                    </div>

                    <div className="div3">
                    <table id="listTable" aria-describedby="listInstructions">
                        <caption id="listInstructions">Edit items, quantity, size, color and brand. Add or remove rows as needed.</caption>
                        <thead>
                        <tr>
                            <th className="tho">Item No.</th>
                            <th className="th1">Item name</th>
                            <th className="th2">Qty</th>
                            <th className="th3">Size</th>
                            <th className="th4">Color</th>
                            <th className="th5">Brand</th>
                            <th className="th6">Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                {rows.length > 0 ? (            
                  rows.map((row, index) => (
                    <tr key={row.id}>
                        {/**Dynamic Row Number */}
                    <td>{index + 1}</td>
                    <td>
                        <input
                        type="text"
                        value={row.name}
                        onChange={(e) =>
                            handleChange(row.id, "name", e.target.value)
                        }
                        />
                    </td>

                    <td>
                        <input
                        type="number"
                        min={0}
                        value={row.quantity}
                        onChange={(e) =>
                            handleChange(row.id, "quantity", e.target.value)
                        }
                        />
                    </td>

                    <td>
                        <input
                        type="text"
                        value={row.size}
                        onChange={(e) =>
                            handleChange(row.id, "size", e.target.value)
                        }
                        />
                    </td>

                     <td>
                        <input
                        type="text"
                        value={row.color}
                        onChange={(e) =>
                            handleChange(row.id, "color", e.target.value)
                        }
                        />
                    </td>

                     <td>
                        <input
                        type="text"
                        value={row.brand}
                        onChange={(e) =>
                            handleChange(row.id, "brand", e.target.value)
                        }
                        />
                    </td>

                    <td>
                        <button
                        onClick={() => deleteRow(row.id)}
                        >
                        Remove 
                        </button>
                    </td>
                    </tr>
                ))) : (
            <tr>
              <td colSpan="5" style={styles.emptyMessage}>
                No items yet. Use "Add Item" to begin.
              </td>
            </tr>
          )}
        </tbody>
                    </table>
                    </div>

                    <div className="controls">
                        <button id="addRow" className="btn btn-ghost" type="button" onClick={addRow}  >+ Add item</button>
                        <button id="importLast" className="btn" type="button">Import from last visit</button>
                        <button id="clearList" className="btn btn-ghost" type="button"  onClick={clearTable}>Clear list</button>
                        <div className="div1"></div>
                        <button id="toStoreSelection" className="btn btn-primary" type="button" onClick={handleBuyNow}>Choose store</button>
                    </div>
                </section>

                
                <section id="section-store" className="card" aria-labelledby="storeTitle" ref={shopsRef}>
                    <div className="section-title">
                    <h3 id="storeTitle">Select your preferred store or POS location</h3>
                    <div className="muted">Step 2 — choose a store</div>
                    </div>

                    <div id="storesContainer" className="store-list" role="list">
                        {/** store items */}
                        <div className="" role="listitem">
                                {
                                demoStores.map((s) => (
                                <div className="store-item">
                                    <strong>{s.name}</strong>
                                    <div className='muted'>{s.address}</div>
                                    <button className="btn-ghost" onClick={() => selectStore(s.id)}>{state.selectedStoreId===s.id ? 'Selected' : 'Select'}</button>
                                </div>
                                ))
                                }
                        </div>
                    </div>

                    <div id="selectedStoreWrap" className="store-selected" aria-live="polite">
                    <strong>Selected store:</strong>
                    <div id="selectedStoreInfo">
                        <div>
                            <strong>{selectStore.store}</strong>
                            <div className="muted">{selectStore.store}</div>
                        </div>
                    </div>
                    </div>

                    <div className="bottom-cta">
                    <button id="submitToPOS" className="btn btn-primary" type="button">Submit list for processing</button>
                    </div>
                </section>
                </div>

                
                <aside>
                <section className="card" aria-labelledby="posTitle">
                    <div className="section-title">
                    <h3 id="posTitle">POS response</h3>
                    <div className="muted">Step 3 — inventory & pricing</div>
                    </div>

                    <div className="div2">
                    <table className="pos-table" id="posTable">
                        <thead>
                        <tr>
                            <th>Item</th>
                            <th>Requested</th>
                            <th>Available</th>
                            <th>Price</th>
                            <th>Total</th>
                        </tr>
                        </thead>
                        <tbody id="posBody">
                        
                        </tbody>
                    </table>
                    </div>

                    <div id="posNotifications"></div>

                    <div className="checkout">
                    <button id="modifyList" className="btn btn-ghost" type="button">Modify list</button>
                    <a href="checkout.html"><button id="confirmPayment" class="btn btn-primary" type="button">Confirm & proceed to payment</button></a>
                    </div>
                </section>

                <div className="card">
                    <div className="muted">Note:</div>
                    <div className="muted">This demo simulates store inventories and pricing. In production the submit action should call your backend API to check and reserve stock.</div>
                </div>
                </aside>
            </div>
        </main>
       </>
    );
}

const styles = {
emptyMessage: {
    textAlign: "center",
    padding: "15px",
    color: "gray",
  },
};

export default ListPage