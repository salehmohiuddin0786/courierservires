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
  login: (data) => request("/auth/login", { method: "POST", body: JSON.stringify({ ...data, role: "driver" }) }),
  register: (data) => request("/auth/register", { method: "POST", body: JSON.stringify({ ...data, role: "driver" }) }),
  createDriver: (data) => request("/drivers", { method: "POST", body: JSON.stringify(data) }),
  getDriver: (driverId) => request(`/drivers/${driverId}`),
  getAssignedShipments: (driverId) => request(`/shipments?driverId=${driverId}`),
  updateShipment: (shipmentId, data) =>
    request(`/shipments/${shipmentId}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  uploadProof: async (file) => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch(`${API_URL}/uploads`, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: "Upload failed" }));
      throw new Error(error.message || "Upload failed");
    }

    return response.json();
  },
};
