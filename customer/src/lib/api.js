const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: "Request failed" }));
    throw new Error(error.message || "Request failed");
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export const api = {
  login: (data) => request("/auth/login", { method: "POST", body: JSON.stringify({ ...data, role: "customer" }) }),
  register: (data) => request("/auth/register", { method: "POST", body: JSON.stringify({ ...data, role: "customer" }) }),
  createCustomer: (data) => request("/customers", { method: "POST", body: JSON.stringify(data) }),
  getCustomer: (customerId) => request(`/customers/${customerId}`),
  updateCustomer: (customerId, data) => request(`/customers/${customerId}`, { method: "PUT", body: JSON.stringify(data) }),
  createShipment: (data) => request("/shipments", { method: "POST", body: JSON.stringify(data) }),
  getShipments: (customerId) => request(`/shipments?customerId=${customerId}`),
  getShipment: (shipmentId) => request(`/shipments/${shipmentId}`),
  trackShipment: (trackingNumber) => request(`/shipments/track/${trackingNumber}`),
};
