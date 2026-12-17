import React, { useState } from "react";
import "./DangerZone.css";

const DangerZone = () => {
  const [confirmation, setConfirmation] = useState("");

  const handleAction = (action) => {
    alert(`${action} initiated.`);
  };

  return (
    <div className="container">

      <div className="page-header">
        <h1>Danger Zone</h1>
        <p>
          These actions are potentially destructive. Please proceed carefully.
        </p>
      </div>

      {/* Warning Banner */}

      <div className="warning-banner">
        <h3>⚠ High Risk Operations</h3>

        <p>
          Some actions cannot be undone. It is highly recommended that you
          create a backup before continuing.
        </p>
      </div>

      {/* Account Status */}

      <section className="danger-card">
        <h2>Account Status</h2>

        <div className="danger-grid">

          <button
            className="warning-btn"
            onClick={() => handleAction("Store Suspended")}
          >
            Suspend Store
          </button>

          <button
            className="secondary-btn"
            onClick={() => handleAction("Store Reactivated")}
          >
            Reactivate Store
          </button>

          <button
            className="warning-btn"
            onClick={() => handleAction("Store Locked")}
          >
            Lock Store
          </button>

        </div>

      </section>

      {/* Data Management */}

      <section className="danger-card">

        <h2>Data Management</h2>

        <div className="danger-grid">

          <button
            className="secondary-btn"
            onClick={() => handleAction("Export All Data")}
          >
            Export All Data
          </button>

          <button
            className="danger-btn"
            onClick={() => handleAction("Orders Deleted")}
          >
            Delete Orders
          </button>

          <button
            className="danger-btn"
            onClick={() => handleAction("Customers Deleted")}
          >
            Delete Customers
          </button>

          <button
            className="danger-btn"
            onClick={() => handleAction("Inventory Deleted")}
          >
            Delete Inventory
          </button>

          <button
            className="danger-btn"
            onClick={() => handleAction("System Logs Deleted")}
          >
            Delete Logs
          </button>

        </div>

      </section>

      {/* Reset */}

      <section className="danger-card">

        <h2>Reset Store</h2>

        <div className="danger-grid">

          <button
            className="warning-btn"
            onClick={() => handleAction("Store Settings Reset")}
          >
            Reset Store Settings
          </button>

          <button
            className="warning-btn"
            onClick={() => handleAction("Business Configuration Reset")}
          >
            Reset Business Configuration
          </button>

          <button
            className="warning-btn"
            onClick={() => handleAction("Employee Permissions Reset")}
          >
            Reset Employee Permissions
          </button>

        </div>

      </section>

      {/* Backup */}

      <section className="danger-card">

        <h2>Backup & Recovery</h2>

        <div className="danger-grid">

          <button
            className="secondary-btn"
            onClick={() => handleAction("Emergency Backup Created")}
          >
            Create Emergency Backup
          </button>

          <button
            className="secondary-btn"
            onClick={() => handleAction("Backup Restored")}
          >
            Restore Backup
          </button>

        </div>

      </section>

      {/* Ownership */}

      <section className="danger-card">

        <h2>Ownership</h2>

        <div className="danger-grid">

          <button
            className="secondary-btn"
            onClick={() => handleAction("Ownership Transfer")}
          >
            Transfer Store Ownership
          </button>

          <button
            className="secondary-btn"
            onClick={() => handleAction("Business Registration Updated")}
          >
            Change Business Registration
          </button>

        </div>

      </section>

      {/* Permanent */}

      <section className="danger-card permanent">

        <h2>Permanent Actions</h2>

        <p>
          Type <strong>DELETE</strong> below before deleting your store.
        </p>

        <input
          type="text"
          placeholder="Type DELETE"
          value={confirmation}
          onChange={(e) => setConfirmation(e.target.value)}
        />

        <div className="danger-grid">

          <button
            className="danger-btn"
            disabled={confirmation !== "DELETE"}
            onClick={() => handleAction("Store Permanently Deleted")}
          >
            Permanently Delete Store
          </button>

          <button
            className="danger-btn"
            disabled={confirmation !== "DELETE"}
            onClick={() => handleAction("TradePulse Account Deleted")}
          >
            Delete TradePulse Account
          </button>

        </div>

      </section>

    </div>
  );
};

export default DangerZone;