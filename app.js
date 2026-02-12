// 🔹 Put your own values here
const supabaseUrl = "https://plwcsvntznpbvrvenywn.supabase.co";
const supabaseKey = "sb_publishable_svhPz5cNkPdeHwzTsdAQug_mC1zcBT8";

// use window.supabase from CDN
const supa = window.supabase.createClient(supabaseUrl, supabaseKey);

// ================= SIGNUP =================
window.signup = async function () {
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value.trim();

    if (!email || !password) {
        alert("Please enter both email and password.");
        return;
    }

    const { data, error } = await supa.auth.signUp({ email, password });

    if (error) {
        alert(error.message);
    } else {
        alert("Signup Successful! Please confirm your email first.");
        window.showLogin(); // switch to login form
        console.log(data);
    }
}

// ================= LOGIN =================
window.login = async function () {
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    if (!email || !password) {
        alert("Please enter both email and password.");
        return;
    }

    const { data, error } = await supa.auth.signInWithPassword({ email, password });

    if (error) {
        alert(error.message);
        return;
    }

    if (!data.user) {
        alert("Login failed: user not found or email not confirmed yet.");
        return;
    }

    alert("Login Successful!");
    window.location.href = "dashboard.html"; // redirect to task page
}
