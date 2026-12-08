// ===================================
// CARTIFY - AUTHENTICATION SYSTEM
// ===================================


// ===================================
// PASSWORD HASHING - DEMO ONLY
// ===================================

async function hashPassword(password) {

    const data = new TextEncoder().encode(password);

    const hash = await crypto.subtle.digest("SHA-256", data);

    return Array.from(new Uint8Array(hash))
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");

}


// ===================================
// USER STORAGE
// ===================================

function getUsers() {

    return JSON.parse(localStorage.getItem("cartify_users")) || [];

}


function saveUsers(users) {

    localStorage.setItem("cartify_users", JSON.stringify(users));

}


// ===================================
// SESSION MANAGEMENT
// ===================================

function getCurrentUser() {

    return (
        JSON.parse(localStorage.getItem("cartify_session")) ||
        JSON.parse(sessionStorage.getItem("cartify_session"))
    );

}


function isPagesFolder() {

    return window.location.pathname.includes("/pages/");

}


// ===================================
// PASSWORD SHOW / HIDE
// ===================================

document.querySelectorAll(".password-toggle").forEach(button => {

    button.addEventListener("click", function () {

        const targetId = this.dataset.target || "loginPassword";

        const input = document.getElementById(targetId);

        if (!input) return;

        const isPassword = input.type === "password";

        input.type = isPassword ? "text" : "password";

        this.innerHTML = isPassword
            ? '<i class="far fa-eye-slash"></i>'
            : '<i class="far fa-eye"></i>';

    });

});


// ===================================
// REGISTER SYSTEM
// ===================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const name = document.getElementById("registerName").value.trim();

        const email = document.getElementById("registerEmail").value.trim().toLowerCase();

        const phone = document.getElementById("registerPhone").value.trim();

        const password = document.getElementById("registerPassword").value;

        const confirmPassword = document.getElementById("confirmPassword").value;

        const acceptTerms = document.getElementById("acceptTerms").checked;

        const message = document.getElementById("registerMessage");

        message.style.color = "#C0392B";


        if (!name || !email || !phone) {

            message.textContent = "Please fill in all required fields.";

            return;

        }


        if (password.length < 8) {

            message.textContent = "Password must contain at least 8 characters.";

            return;

        }


        if (password !== confirmPassword) {

            message.textContent = "Passwords do not match.";

            return;

        }


        if (!acceptTerms) {

            message.textContent = "Please accept the Terms & Conditions.";

            return;

        }


        const users = getUsers();

        const existingUser = users.find(user => user.email === email);


        if (existingUser) {

            message.textContent = "This email is already registered.";

            return;

        }


        try {

            const passwordHash = await hashPassword(password);

            const newUser = {

                id: Date.now(),

                name: name,

                email: email,

                phone: phone,

                passwordHash: passwordHash

            };


            users.push(newUser);

            saveUsers(users);


            message.style.color = "#087F5B";

            message.textContent = "Account created successfully! Redirecting...";


            setTimeout(() => {

                window.location.href = "login.html";

            }, 1500);

        }

        catch (error) {

            message.textContent = "Something went wrong. Please try again.";

        }

    });

}



// ===================================
// LOGIN SYSTEM
// ===================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();

        const password = document.getElementById("loginPassword").value;

        const rememberMe = document.getElementById("rememberMe").checked;

        const message = document.getElementById("loginMessage");

        message.style.color = "#C0392B";


        try {

            const users = getUsers();

            const passwordHash = await hashPassword(password);


            const user = users.find(item =>

                item.email === email &&

                item.passwordHash === passwordHash

            );


            if (!user) {

                message.textContent = "Invalid email or password.";

                return;

            }


            const session = {

                id: user.id,

                name: user.name,

                email: user.email

            };


            localStorage.removeItem("cartify_session");

            sessionStorage.removeItem("cartify_session");


            if (rememberMe) {

                localStorage.setItem(
                    "cartify_session",
                    JSON.stringify(session)
                );

            }

            else {

                sessionStorage.setItem(
                    "cartify_session",
                    JSON.stringify(session)
                );

            }


            // Update account profile

            const existingAccount = JSON.parse(

                localStorage.getItem("cartify_account")

            ) || {};


            if (existingAccount.email === user.email || !existingAccount.email) {

                localStorage.setItem("cartify_account", JSON.stringify({

                    ...existingAccount,

                    name: user.name,

                    email: user.email,

                    phone: user.phone

                }));

            }


            message.style.color = "#087F5B";

            message.textContent = "Login successful! Redirecting...";


            setTimeout(() => {

                window.location.href = "account.html";

            }, 1000);

        }

        catch (error) {

            message.textContent = "Login failed. Please try again.";

        }

    });

}



// ===================================
// FORGOT PASSWORD - DEMO
// ===================================

const forgotPassword = document.getElementById("forgotPassword");

if (forgotPassword) {

    forgotPassword.addEventListener("click", function (event) {

        event.preventDefault();

        alert(

            "Password recovery is not available in this demo. " +

            "A real application needs a secure email verification system."

        );

    });

}



// ===================================
// LOGOUT SYSTEM
// ===================================

function logoutUser() {

    localStorage.removeItem("cartify_session");

    sessionStorage.removeItem("cartify_session");


    window.location.href = isPagesFolder()

        ? "login.html"

        : "pages/login.html";

}



// ===================================
// NAVBAR LOGIN STATUS
// ===================================

function updateNavbarAuth() {

    const accountLink = document.getElementById("navAccountLink");

    const userName = document.getElementById("navUserName");


    if (!accountLink) return;


    const session = getCurrentUser();


    const accountPath = isPagesFolder()

        ? "account.html"

        : "pages/account.html";


    const loginPath = isPagesFolder()

        ? "login.html"

        : "pages/login.html";


    if (session) {

        accountLink.href = accountPath;

        accountLink.setAttribute("aria-label", "My Account");


        if (userName) {

            userName.textContent = session.name;

        }

    }

    else {

        accountLink.href = loginPath;

        accountLink.setAttribute("aria-label", "Login");


        if (userName) {

            userName.textContent = "";

        }

    }

}


// Support both normal page loading and dynamically loaded scripts

if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", updateNavbarAuth);

}

else {

    updateNavbarAuth();

}