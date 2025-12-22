const API_URL = "https://codelearn-api.vercel.app/"; // Sesuaikan port backend Anda

async function fetchAPI(endpoint, method = "GET", body = null) {
    const token = localStorage.getItem("token");
    const headers = { "Content-Type": "application/json" };
    if (token) headers["Authorization"] = `Bearer ${token}`;

    const options = { method, headers };
    if (body) options.body = JSON.stringify(body);

    const response = await fetch(`${API_URL}${endpoint}`, options);
    return response;
}

function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "index.html";
}

// Cek Redirect jika belum login
function checkAuth(requiredRole) {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    if (!token) window.location.href = "index.html";
    if (requiredRole && role !== requiredRole) {
        alert("Akses ditolak!");
        window.location.href = "index.html"; // Atau dashboard yang sesuai
    }
}