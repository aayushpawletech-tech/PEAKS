// ================= ACCOUNT MODAL =================

const accountModal = bootstrap.Modal.getOrCreateInstance(
    document.getElementById("accountModal")
);


// ================= GET FORMS =================

const loginForm = document.getElementById("login-form");

const registerForm = document.getElementById("register-form");


// ================= DEMO PASSWORD =================

const demoPassword = "PeaksDemo123";


// ================= GET REGISTERED USERS =================

function getUsers() {

    return JSON.parse(
        localStorage.getItem("peaksUsers") || "[]"
    );

}


// ================= GET CURRENT USER =================

function getCurrentUser() {

    return JSON.parse(
        sessionStorage.getItem("peaksCurrentUser") || "null"
    );

}


// ================= REGISTRATION =================

registerForm.addEventListener("submit", function (event) {

    event.preventDefault();


    // GET REGISTRATION DETAILS

    const name = document.getElementById("register-name")
        .value.trim();

    const email = document.getElementById("register-email")
        .value.trim().toLowerCase();

    const mobile = document.getElementById("register-mobile")
        .value.trim();

    const password = registerForm
    .querySelector("#register-password")
    .value.trim();

    const confirmPassword = registerForm
        .querySelector("#register-confirm-password")
        .value.trim();


    // VALIDATE NAME

    if (!name) {

        alert("Please enter your name!");

        return;

    }


    // CHECK PASSWORDS

    if (password !== confirmPassword) {

        alert("Passwords do not match!");

        return;

    }


    // CHECK DEMO PASSWORD

    if (password !== demoPassword) {

        alert("Please use the demo password: PeaksDemo123");

        return;

    }


    // GET EXISTING USERS

    const users = getUsers();


    // CHECK EXISTING EMAIL

    const existingUser = users.find(
        user => user.email === email
    );

    if (existingUser) {

        alert("Email is already registered!");

        return;

    }


    // CREATE NEW USER PROFILE

    const newUser = {

        name: name,

        email: email,

        mobile: mobile

    };


    // ADD USER

    users.push(newUser);


    // SAVE USER PROFILES

    localStorage.setItem(
        "peaksUsers",
        JSON.stringify(users)
    );


    alert("Registration successful! Please login.");


    // RESET REGISTRATION FORM

    registerForm.reset();


    // OPEN LOGIN TAB

    const loginTab = document.querySelector(
        '[data-bs-target="#login-content"]'
    );

    if (loginTab) {

        bootstrap.Tab.getOrCreateInstance(loginTab).show();

    }


    // FILL REGISTERED EMAIL

    document.getElementById("login-email").value = email;

});


// ================= LOGIN =================

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();


    // GET LOGIN DETAILS

    const email = document.getElementById("login-email")
        .value.trim().toLowerCase();

    const password = loginForm
    .querySelector("#login-password")
    .value.trim();


    // GET REGISTERED USERS

    const users = getUsers();


    // FIND USER

    const user = users.find(
        item => item.email === email
    );


    // VALIDATE LOGIN

    if (!user || password !== demoPassword) {

        alert("Invalid email or demo password!");

        return;

    }


    // SAVE CURRENT USER

    sessionStorage.setItem(
        "peaksCurrentUser",
        JSON.stringify(user)
    );


    // RESET LOGIN FORM

    loginForm.reset();


    // CLOSE ACCOUNT MODAL

   document.getElementById("accountModal")
    .addEventListener("hidden.bs.modal", function () {

        document.dispatchEvent(
            new Event("peaksLoginSuccess")
        );

    }, { once: true });

accountModal.hide();

});


// ================= LOGOUT =================

function logoutUser() {

    sessionStorage.removeItem("peaksCurrentUser");

    window.location.reload();

}

// ================= PROFILE MODAL =================

const profileModal = bootstrap.Modal.getOrCreateInstance(
    document.getElementById("profileModal")
);


// ================= GET PROFILE ELEMENTS =================

const accountButton =
    document.getElementById("account-btn");

const profileBookingsButton =
    document.getElementById("profile-bookings-btn");

const profileLogoutButton =
    document.getElementById("profile-logout-btn");


// ================= ACCOUNT BUTTON =================

accountButton.addEventListener("click", function () {

    const currentUser = getCurrentUser();

    if (currentUser) {

        openProfile();

    } else {

        accountModal.show();

    }

});


// ================= OPEN PROFILE =================

function openProfile() {

    const currentUser = getCurrentUser();

    if (!currentUser) {

        accountModal.show();

        return;

    }

    // DISPLAY NAME

    document.getElementById("profile-name").textContent =
        currentUser.name;

    // DISPLAY EMAIL

    document.getElementById("profile-email").textContent =
        currentUser.email;

    // DISPLAY MOBILE

    document.getElementById("profile-mobile").textContent =
        "+91 " + currentUser.mobile;

    // DISPLAY TOTAL BOOKINGS

    const bookings = getCurrentUserBookings();

    document.getElementById("profile-booking-count")
        .textContent = bookings.length;

    // SHOW PROFILE

    profileModal.show();

}


// ================= PROFILE MY BOOKINGS =================

profileBookingsButton.addEventListener("click", function () {

    document.getElementById("profileModal")
        .addEventListener("hidden.bs.modal", function () {

            displayMyBookings();

            myBookingsModal.show();

        }, { once: true });

    profileModal.hide();

});


// ================= PROFILE LOGOUT =================

profileLogoutButton.addEventListener("click", function () {

    const confirmLogout = confirm(
        "Are you sure you want to logout?"
    );

    if (confirmLogout) {

        logoutUser();

    }

});


// ================= END PROFILE SYSTEM =================