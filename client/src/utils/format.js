export const formatPrice = (value) => `${Number(value || 0).toFixed(2)} DH`;

export const stockInfo = (quantity) => {
  const qty = Number(quantity || 0);

  if (qty <= 0) {
    return { label: "Rupture", className: "badge-stock badge-stock-out" };
  }
  if (qty < 5) {
    return { label: "Stock faible", className: "badge-stock badge-stock-low" };
  }
  return { label: "En stock", className: "badge-stock badge-stock-ok" };
};
