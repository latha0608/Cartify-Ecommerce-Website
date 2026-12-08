// CARTIFY - MY ACCOUNT

const accountForm = document.getElementById("accountForm");

const accountName = document.getElementById("accountName");
const accountEmail = document.getElementById("accountEmail");
const accountPhone = document.getElementById("accountPhone");
const accountCity = document.getElementById("accountCity");
const accountAddress = document.getElementById("accountAddress");

const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");
const saveMessage = document.getElementById("saveMessage");

// Load saved profile
function loadAccount() {

    const account = JSON.parse(
        localStorage.getItem("cartify_account")
    ) || {};

    accountName.value = account.name || "";
    accountEmail.value = account.email || "";
    accountPhone.value = account.phone || "";
    accountCity.value = account.city || "";
    accountAddress.value = account.address || "";

    profileName.textContent = account.name || "Welcome!";
    profileEmail.textContent = account.email || "Your CARTIFY account";
}

// Save profile
accountForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const account = {
        name: accountName.value.trim(),
        email: accountEmail.value.trim(),
        phone: accountPhone.value.trim(),
        city: accountCity.value.trim(),
        address: accountAddress.value.trim()
    };

    localStorage.setItem(
        "cartify_account",
        JSON.stringify(account)
    );

    profileName.textContent = account.name || "Welcome!";
    profileEmail.textContent = account.email || "Your CARTIFY account";

    saveMessage.textContent = "Your profile has been saved successfully!";

});

// Initialize
loadAccount();