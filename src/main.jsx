import React, { useState, useMemo } from "react";
import { createRoot } from "react-dom/client";
import catalog from "./data/products.json";
import { ProductVisual, VariantIcon } from "./ProductVisual.jsx";
import "./styles.css";

const money = (n) => `$${Number(n || 0).toFixed(2)}`;
const storageKey = "wyze-security-system-bundle-v4";

const initialSelections = () => ({
  selections: Object.fromEntries(
    catalog.products.map((p) => [p.id, { ...p.initial }]),
  ),
  variants: Object.fromEntries(
    catalog.products.map((p) => [p.id, p.variants?.[0]?.id ?? "default"]),
  ),
});

function GuaranteeSeal() {
  return (
    <>
      <img
        src="images/Satisfaction-Badge-05.png"
        alt="satisfaction"
        className="seal-img"
      />
    </>
  );
}

function Stepper({ value, onChange }) {
  return (
    <div className="stepper-control" aria-label="Quantity selector">
      <button
        type="button"
        className="stepper-btn"
        onClick={() => onChange(Math.max(0, value - 1))}
        disabled={value === 0}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="stepper-count">{value}</span>
      <button
        type="button"
        className="stepper-btn"
        onClick={() => onChange(value + 1)}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}

function ProductCard({
  product,
  quantities,
  setQuantity,
  activeVariant,
  setActiveVariant,
}) {
  const qty = quantities[activeVariant] ?? 0;

  return (
    <article className={`product-card ${qty > 0 ? "is-selected" : ""}`}>
      {product.badge && <span className="card-badge">{product.badge}</span>}

      <div className="product-visual-wrapper">
        <ProductVisual kind={product.kind} />
      </div>

      <div className="product-info">
        <h3 className="product-title">{product.name}</h3>
        <p className="product-desc">{product.description}</p>
        <a href="#learn-more" className="learn-more-link">
          Learn More
        </a>

        {product.variants && (
          <div className="variants-row">
            {product.variants.map((v) => (
              <button
                key={v.id}
                type="button"
                className={`variant-btn ${activeVariant === v.id ? "active" : ""}`}
                onClick={() => setActiveVariant(product.id, v.id)}
              >
                <VariantIcon colorId={v.id} />
                <span>{v.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="card-bottom-row">
        <Stepper
          value={qty}
          onChange={(val) => setQuantity(product.id, activeVariant, val)}
        />
        <div className="price-box">
          {product.compareAt > product.price && (
            <span className="compare-price">{money(product.compareAt)}</span>
          )}
          <span className="actual-price">{money(product.price)}</span>
        </div>
      </div>
    </article>
  );
}

function App() {
  const [openStep, setOpenStep] = useState("cameras");
  const savedData = React.useMemo(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) : initialSelections();
    } catch {
      return initialSelections();
    }
  }, []);

  const [selections, setSelections] = useState(savedData.selections);
  const [selectedVariants, setSelectedVariants] = useState(savedData.variants);
  const changeVariant = (productId, variantId) => {
    setSelectedVariants((prev) => ({
      ...prev,
      [productId]: variantId,
    }));
  };
  const [savedStatus, setSavedStatus] = useState(false);

  const setQuantity = (productId, variantId, val) => {
    setSelections((prev) => ({
      ...prev,
      [productId]: {
        ...(prev[productId] || {}),
        [variantId]: Math.max(0, val),
      },
    }));
  };

  const selectedLines = useMemo(() => {
    return catalog.products.flatMap((p) => {
      const pSelections = selections[p.id] || {};
      return Object.entries(pSelections)
        .filter(([, qty]) => qty > 0)
        .map(([variant, qty]) => ({
          product: p,
          variant,
          qty,
          totalPrice: p.price * qty,
          compareTotal: p.compareAt * qty,
        }));
    });
  }, [selections]);

  const subtotal = useMemo(() => {
    return selectedLines.reduce((sum, l) => sum + l.totalPrice, 0);
  }, [selectedLines]);

  const compareTotal = useMemo(() => {
    return selectedLines.reduce((sum, l) => sum + l.compareTotal, 0) + 5.99;
  }, [selectedLines]);

  const totalSavings = Math.max(0, compareTotal - subtotal);

  const getCategoryCount = (categoryId) => {
    return selectedLines.filter((l) => l.product.category === categoryId)
      .length;
  };

  const handleSave = () => {
    localStorage.setItem(
      storageKey,
      JSON.stringify({
        selections,
        variants: selectedVariants,
      }),
    );
    setSavedStatus(true);
    setTimeout(() => setSavedStatus(false), 2500);
  };

  const getStepIcon = (iconName) => {
    switch (iconName) {
      case "camera":
        return "◉";
      case "shield":
        return "🛡";
      case "sensor":
        return "📡";
      case "grid":
        return "⠿";
      default:
        return "◉";
    }
  };

  return (
    <div className="app-root">
      <main className="page-container">
        <h1 className="mobile-header-title">Let's get started!</h1>

        <div className="layout-grid">
          <section
            className="builder-section"
            aria-label="Security system setup steps"
          >
            {catalog.steps.map((step, idx) => {
              const isOpen = openStep === step.id;
              const count = getCategoryCount(step.id);
              const productsInStep = catalog.products.filter(
                (p) => p.category === step.id,
              );

              return (
                <div
                  key={step.id}
                  className={`accordion-item ${isOpen ? "is-open" : ""}`}
                >
                  <button
                    type="button"
                    className={`accordion-header ${isOpen ? "is-open" : ""}`}
                    onClick={() => setOpenStep(isOpen ? "" : step.id)}
                  >
                    <div className="accordion-header-left">
                      <div className="step-icon-wrapper">
                        {getStepIcon(step.icon)}
                      </div>
                      <div>
                        <div className="step-badge">STEP {idx + 1} OF 4</div>
                        <div className="step-title-text">{step.title}</div>
                      </div>
                    </div>

                    <div className="accordion-state">
                      {count > 0 && <span>{count} selected</span>}
                      <span className="arrow">{isOpen ? "▲" : "▼"}</span>
                    </div>
                  </button>

                  {isOpen && (
                    <div className="accordion-body">
                      <div className="cards-grid">
                        {productsInStep.map((p) => (
                          <ProductCard
                            key={p.id}
                            product={p}
                            quantities={selections[p.id] || {}}
                            activeVariant={selectedVariants[p.id]}
                            setActiveVariant={changeVariant}
                            setQuantity={setQuantity}
                          />
                        ))}
                      </div>

                      {catalog.steps[idx + 1] && (
                        <button
                          type="button"
                          className="next-step-btn"
                          onClick={() => setOpenStep(catalog.steps[idx + 1].id)}
                        >
                          Next: {catalog.steps[idx + 1].title}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </section>

          <aside className="review-panel" aria-label="Order summary">
            <div className="review-panel-inner">
              <div className="review-panel-header">
                <span className="review-label">REVIEW</span>
                <h2 className="review-panel-title">Your security system</h2>
                <p className="review-panel-subtitle">
                  Review your personalized protection system designed to keep
                  what matters most safe.
                </p>
              </div>

              <div className="review-body-split">
                <div className="review-category-group">
                  {["cameras", "sensors", "protection", "plan"].map((catId) => {
                    const groupLines = selectedLines.filter(
                      (l) => l.product.category === catId,
                    );
                    if (!groupLines.length) return null;

                    const catTitles = {
                      cameras: "CAMERAS",
                      sensors: "SENSORS",
                      protection: "ACCESSORIES",
                      plan: "PLAN",
                    };

                    return (
                      <div key={catId} className="review-category">
                        <div className="review-category-title">
                          {catTitles[catId]}
                        </div>
                        {groupLines.map((l) => (
                          <div
                            key={`${l.product.id}-${l.variant}`}
                            className="review-line-item"
                          >
                            <div className="review-item-left">
                              <div className="review-item-visual">
                                <ProductVisual kind={l.product.kind} />
                              </div>
                              <div className="review-item-name">
                                {l.product.name}
                                {l.variant !== "default"
                                  ? ` · ${l.variant}`
                                  : ""}
                              </div>
                            </div>

                            <div className="review-item-right">
                              <Stepper
                                value={l.qty}
                                onChange={(val) =>
                                  setQuantity(l.product.id, l.variant, val)
                                }
                              />
                              <div className="review-price-block">
                                {l.compareTotal > l.totalPrice && (
                                  <span className="line-compare-price">
                                    {money(l.compareTotal)}
                                  </span>
                                )}
                                <span
                                  className={`line-final-price ${l.product.isFree ? "is-free" : ""}`}
                                >
                                  {l.product.isFree
                                    ? "FREE"
                                    : money(l.totalPrice)}
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    );
                  })}

                  <div
                    className="review-line-item"
                    style={{ marginTop: "6px" }}
                  >
                    <div className="review-item-left">
                      <div className="review-item-visual">
                        <ProductVisual kind="fast-shipping" />
                      </div>
                      <div className="review-item-name">Fast Shipping</div>
                    </div>
                    <div className="review-item-right">
                      <span className="line-compare-price">$5.99</span>
                      <span className="line-final-price is-free">FREE</span>
                    </div>
                  </div>
                </div>

                <div className="review-summary-side">
                  <div className="summary-top">
                    <div className="guarantee-block">
                      <GuaranteeSeal />
                      <div className="guarantee-text">
                        <h4>30-day hassle-free returns</h4>
                        <p>
                          If you're not totally in love with the product, we
                          will refund you 100%.
                        </p>
                      </div>
                    </div>

                    <div className="financing-row">
                      <span className="financing-pill">
                        as low as {money(subtotal / 11)}/mo
                      </span>

                      <div className="totals-row">
                        <span className="total-compare-price">
                          {money(compareTotal)}
                        </span>

                        <span className="total-actual-price">
                          {money(subtotal)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="summary-box">
                    {totalSavings > 0 && (
                      <div className="savings-banner">
                        Congrats! You're saving {money(totalSavings)} on your
                        security bundle!
                      </div>
                    )}

                    <button
                      type="button"
                      className="checkout-btn"
                      onClick={() =>
                        alert("Proceeding to checkout with your Wyze bundle!")
                      }
                    >
                      Checkout
                    </button>

                    <button
                      type="button"
                      className="save-later-link"
                      onClick={handleSave}
                    >
                      {savedStatus
                        ? "✓ System Saved to Storage"
                        : "Save my system for later"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
