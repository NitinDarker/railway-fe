import { Fitting, Inspection } from "./types"; // We'll define these types later

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";

const getAuthHeader = () => {
  // Note: 'window' is only available on the client side.
  const token =
    typeof window !== "undefined" ? localStorage.getItem("userToken") : null;
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const apiClient = {
  async post<T>(endpoint: string, data: unknown): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeader(),
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "API request failed");
    }
    return response.json();
  },

  async get<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeader(),
      },
    });
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "API request failed");
    }
    return response.json();
  },
};

// Define some types for our data for better code quality
export const fittingApi = {
  getDetails: (
    qrCode: string
  ): Promise<Fitting & { inspections: Inspection[] }> => {
    return apiClient.get(`/fittings/${qrCode}`);
  },
};

export const inspectionApi = {
  create: (data: {
    fitting_id: string;
    result: string;
    remarks: string;
  }): Promise<Inspection> => {
    return apiClient.post("/inspections", data);
  },
};
