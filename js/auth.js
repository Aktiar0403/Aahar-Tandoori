// -----------------------------
// AUTHENTICATION SYSTEM
// -----------------------------

// Login Function
async function loginUser(email, password) {
    try {
        const result = await _auth.signInWithEmailAndPassword(email, password);
        localStorage.setItem("authUser", result.user.uid);
        window.location.href = "dashboard.html";
    } catch (err) {
        alert("Login Failed: " + err.message);
    }
}

// Logout Function
function logoutUser() {
    _auth.signOut().then(() => {
        localStorage.removeItem("authUser");
        window.location.href = "index.html";
    });
}

// Guard: Block dashboard if not logged in
function requireAuth() {
    const user = localStorage.getItem("authUser");

    _auth.onAuthStateChanged((u) => {
        if (!u || !user) {
            localStorage.removeItem("authUser");
            window.location.href = "index.html";
        }
    });
}
