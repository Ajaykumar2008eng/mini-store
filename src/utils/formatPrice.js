export const toINR = (usd) => Math.round(usd * 85);

export const formatPrice = (inr) => "₹" + inr.toLocaleString("en-IN");
