const SUPABASE_URL = "https://<your-project-ref>.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_...";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

// Wait until the HTML page is completely loaded in the browser
document.addEventListener("DOMContentLoaded", () => {
    
   
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const registerBtn = document.getElementById("register-btn");
    const loginBtn = document.getElementById("login-btn");
    const usernameInput = document.getElementById("username");


    // ==========================================
    // 3. HANDLING THE SIGN-UP BUTTON CLICK
    // ==========================================
    if (registerBtn) {
        registerBtn.addEventListener("click", async (event) => {
            // Prevent the standard HTML form from refreshing the browser page
            event.preventDefault(); 
            
            // Grab whatever text the user typed into the input boxes
            const email = emailInput.value;
            const password = passwordInput.value;

            // Send the sign-up request to Supabase API
            const { data, error } = await supabaseClient.auth.signUp({
                email: email,
                password: password,
                options: {
                    data: {
                        username: usernameInput.value
                    }
                }
            });

            if (error) {
                // If something goes wrong (e.g. invalid email), alert the user
                alert("Sign Up Error: " + error.message);
            } else {
                // Success! Prompt them to check their inbox
                alert("Sign Up Success! Please check your email for a confirmation link.");
                console.log("Registered User Data:", data);
            }
        });
    }


    // ==========================================
    // 4. HANDLING THE LOGIN BUTTON CLICK
    // ==========================================
    if (loginBtn) {
        loginBtn.addEventListener("click", async (event) => {
            // Prevent the standard HTML form from refreshing the browser page
            event.preventDefault(); 
            
            // Grab whatever text the user typed into the input boxes
            const email = emailInput.value;
            const password = passwordInput.value;

            // Send the login request to Supabase API
            const { data, error } = await supabaseClient.auth.signInWithPassword({
                email: email,
                password: password,
            });

            if (error) {
                // If password or email is incorrect, alert the user
                alert("Login Error: " + error.message);
            } else {
                alert("Login Success! Welcome back.");
                console.log("Logged-In User Data:", data);
                window.location.href = "index.html";
            }
        });
    }
});