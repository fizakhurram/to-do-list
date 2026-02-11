// Global Supabase client
const supabase_url = "https://plwcsvntznpbvrvenywn.supabase.co";
const supabase_key = "sb_publishable_svhPz5cNkPdeHwzTsdAQug_mC1zcBT8";
const supabase = window.supabase.createClient(supabase_url, supabase_key);

// Show/hide forms
function showSignup() {
    document.getElementById("signupForm").style.display = "block";
    document.getElementById("loginForm").style.display = "none";
}
function showLogin() {
    document.getElementById("signupForm").style.display = "none";
    document.getElementById("loginForm").style.display = "block";
}

// Signup
async function signUp() {
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value.trim();

    if (!email || !password) return alert("Email and password required!");

    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) return alert(error.message);
    alert("Signup successful! Please login.");
    showLogin();
}

// Login
async function login() {
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    if (!email || !password) return alert("Email and password required!");

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return alert(error.message);
    alert("Login successful!");
    window.location.href = "dashboard.html";
}
