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
  login: (data) => request("/auth/login", { method: "POST", body: JSON.stringify({ ...data, role: "admin" }) }),
  getAdmins: () => request("/admins"),
  createAdmin: (data) => request("/admins", { method: "POST", body: JSON.stringify(data) }),
  getCustomers: () => request("/customers"),
  getDrivers: () => request("/drivers"),
  getShipments: () => request("/shipments"),
  createShipment: (data) => request("/shipments", { method: "POST", body: JSON.stringify(data) }),
  updateShipment: (shipmentId, data) =>
    request(`/shipments/${shipmentId}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  assignDriver: (shipmentId, driverId) =>
    request(`/shipments/${shipmentId}/assign-driver`, {
      method: "PATCH",
      body: JSON.stringify({ driverId }),
    }),
};
