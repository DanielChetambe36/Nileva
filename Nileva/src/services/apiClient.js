const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "http://localhost:8080/api";

class ApiClient {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  getToken() {
    return localStorage.getItem("accessToken");
  }

  async request(endpoint, options = {}) {
    const token = this.getToken();

    const response = await fetch(
      `${this.baseURL}${endpoint}`,
      {
        headers: {
          "Content-Type": "application/json",

          ...(token && {
            Authorization: `Bearer ${token}`,
          }),

          ...options.headers,
        },

        ...options,
      }
    );

    if (!response.ok) {
      const error =
        await response.json().catch(() => ({}));

      throw new Error(
        error.message || "Request failed."
      );
    }

    if (response.status === 204) {
      return null;
    }

    return response.json();
  }

  get(endpoint) {
    return this.request(endpoint);
  }

  post(endpoint, body) {
    return this.request(endpoint, {
      method: "POST",
      body: JSON.stringify(body),
    });
  }

  put(endpoint, body) {
    return this.request(endpoint, {
      method: "PUT",
      body: JSON.stringify(body),
    });
  }

  patch(endpoint, body) {
    return this.request(endpoint, {
      method: "PATCH",
      body: JSON.stringify(body),
    });
  }

  delete(endpoint) { 
    return this.request(endpoint, {
      method: "DELETE",
    });
  }
}

export default new ApiClient();