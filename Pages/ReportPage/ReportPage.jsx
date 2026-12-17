import React, { useRef, useState, useEffect } from "react";
import "./ReportPage.css";

export default function ReportsPage() {

  const salesRef = useRef(null);
  const inventoryRef = useRef(null);
  const financialRef = useRef(null);
  const serviceRef = useRef(null);
  const paymentRef = useRef(null);
  const customerRef = useRef(null);
  const operationalRef = useRef(null);
  const marketingRef = useRef(null);
  const customRef = useRef(null);
  const forecastingRef = useRef(null);

  const [activeSection, setActiveSection] = useState("sales");

  const sectionRefs = {
    sales: salesRef,
    inventory: inventoryRef,
    financial: financialRef,
    service: serviceRef,
    payment: paymentRef,
    customer: customerRef,
    operational: operationalRef,
    marketing: marketingRef,
    custom: customRef,
    forecasting: forecastingRef
  };

  const scrollToSection = (sectionName) => {

    const element = sectionRefs[sectionName]?.current;

    if (!element) return;

    const container = document.querySelector(".report-content");

    const containerHeight = container.clientHeight;

    const elementTop = element.offsetTop;

    const elementHeight = element.clientHeight;

    container.scrollTo({
      top: elementTop - containerHeight / 4 + elementHeight / 4,
      behavior: "smooth"
    });
  };

  useEffect(() => {
    const observer =
      new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (
              entry.isIntersecting
            ) {
              setActiveSection(
                entry.target.id
              );
            }
          });
        },

        {
          root: document.querySelector( ".report-content"),
          threshold: 0.5
        }
      );

    const sections = document.querySelectorAll(".report-section");

    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const menuItems = [
    { id: "sales", label: "Sales Reports" },
    { id: "inventory", label: "Inventory Reports"},
    { id: "financial", label: "Financial Reports"},
    { id: "service", label: "Service Reports" },
    { id: "payment", label: "Payment Reports" },
    { id: "customer",label: "Customer Reports"},
    { id: "operational",label: "Operational Reports"},
    { id: "marketing", label: "Marketing & Promotion Reports"},
    { id: "custom", label: "Custom Reports"},
    { id: "forecasting", label:"Analytics & Forecasting Reports"}
  ];

  return (
    <div className="reports-page">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2>
          Reports & Analytics
        </h2>

        <ul>
          {menuItems.map(item => (
            <li
              key={item.id}
              className={ activeSection === item.id  ? "active" : ""}
              onClick={() =>
                scrollToSection(
                  item.id
                )
              }
            >
              {item.label}
            </li>
          ))}
        </ul>
      </aside>

      {/* Main Content */}

      <main className="report-content">
        <section
          id="sales"
          ref={salesRef}
          className="report-section"
        >
          <h1>Sales Reports</h1>

          <div className="card-grid">

            <div className="card">
              Revenue
              <h2>$12,450</h2>
            </div>

            <div className="card">
              Avg Order Value
              <h2>$55.20</h2>
            </div>

            <div className="card">
              Peak Period
              <h2>Sat - 2pm</h2>
            </div>

          </div>

        </section>

        <section
          id="inventory"
          ref={inventoryRef}
          className="report-section"
        >
          <h1>
            Inventory Reports
          </h1>
          <p>
            Stock levels,
            reorder analysis,
            inventory valuation,
            dead stock tracking.
          </p>
        </section>

        <section
          id="financial"
          ref={financialRef}
          className="report-section"
        >
          <h1>
            Financial Reports
          </h1>
          <p>
            Revenue,
            expenses,
            profit margins,
            tax summaries.
          </p>
        </section>

        <section
          id="service"
          ref={serviceRef}
          className="report-section"
        >
          <h1>
            Service Reports
          </h1>
          <p>
            Service requests,
            repairs,
            maintenance
            performance.
          </p>
        </section>

        <section
          id="payment"
          ref={paymentRef}
          className="report-section"
        >
          <h1>
            Payment Reports
          </h1>
          <p>
            Payment methods,
            failed payments,
            transaction trends.
          </p>
        </section>

        <section
          id="customer"
          ref={customerRef}
          className="report-section"
        >
          <h1>
            Customer Reports
          </h1>
          <p>
            Customer growth,
            retention,
            segmentation.
          </p>
        </section>

        <section
          id="operational"
          ref={operationalRef}
          className="report-section"
        >
          <h1>
            Operational Reports
          </h1>
          <p>
            Staff productivity,
            workflow efficiency,
            task completion.
          </p>
        </section>

        <section
          id="marketing"
          ref={marketingRef}
          className="report-section"
        >
          <h1>
            Marketing Reports
          </h1>
          <p>
            Campaign ROI,
            promotion performance,
            customer engagement.
          </p>
        </section>

        <section
          id="custom"
          ref={customRef}
          className="report-section"
        >
          <h1>
            Custom Reports
          </h1>
          <p>
            User-defined report
            builder and exports.
          </p>
        </section>

        <section
          id="forecasting"
          ref={forecastingRef}
          className="report-section"
        >
          <h1>
            Forecasting Reports
          </h1>
          <p>
            AI forecasting,
            demand prediction,
            future revenue
            projections.
          </p>
        </section>

      </main>

    </div>
  );
}