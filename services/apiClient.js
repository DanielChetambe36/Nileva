
const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api";

let store = null;

export const injectStore = (_store) => {
    store = _store;
};

class ApiClient {
    constructor() {
        this.baseURL = API_BASE_URL;
    }

    // Read the latest access token directly from Redux.
    getToken() {
        return store?.getState()?.auth?.accessToken ?? null;
    }

    async request(endpoint, options = {}) {
        const token = this.getToken();

        const headers = {
            "Content-Type": "application/json",
            ...options.headers,
        };

        if (token) {
            headers.Authorization = `Bearer ${token}`;
        }

        const response = await fetch(`${this.baseURL}${endpoint}`, {
            ...options,
            headers,
        });

        // Handle unsuccessful responses.
        if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));

    const error = new Error(
        errorData.message ||
        errorData.error ||
        `Request failed with status ${response.status}`
    );

    // Preserve HTTP status for Redux
    error.status = response.status;

    throw error;
}

        // Handle empty responses.
        if (response.status === 204) {
            return null;
        }

        // Parse response.
        const contentType = response.headers.get("content-type");

        if (contentType?.includes("application/json")) {
            return await response.json();
        }

        return await response.text();
    }

    // GET
    get(endpoint, options = {}) {
        return this.request(endpoint, {
            ...options,
            method: "GET",
        });
    }

    // POST
    post(endpoint, body, options = {}) {
        return this.request(endpoint, {
            ...options,
            method: "POST",
            body: JSON.stringify(body),
        });
    }

    // PUT
    put(endpoint, body, options = {}) {
        return this.request(endpoint, {
            ...options,
            method: "PUT",
            body: JSON.stringify(body),
        });
    }

    // PATCH
    patch(endpoint, body, options = {}) {
        return this.request(endpoint, {
            ...options,
            method: "PATCH",
            body: JSON.stringify(body),
        });
    }

    // DELETE
    delete(endpoint, options = {}) {
        return this.request(endpoint, {
            ...options,
            method: "DELETE",
        });
    }
}

const apiClient = new ApiClient();

export default apiClient;
