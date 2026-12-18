// ================= BOOKING VARIABLES =================

let selectedPackage = null;

let bookingDetails = null;

let bookingAwaitingLogin = false;


// ================= INITIALIZE MODALS =================

const packageModal = bootstrap.Modal.getOrCreateInstance(
    document.getElementById("packageModal")
);

const tripModal = bootstrap.Modal.getOrCreateInstance(
    document.getElementById("tripModal")
);

const travellerModal = bootstrap.Modal.getOrCreateInstance(
    document.getElementById("travellerModal")
);

const bookingModal = bootstrap.Modal.getOrCreateInstance(
    document.getElementById("bookingModal")
);


// ================= GET HTML ELEMENTS =================

const exploreButtons =
    document.querySelectorAll(".explore-btn");

const bookNowButton =
    document.getElementById("package-book-btn");

const tripDate =
    document.getElementById("trip-date");

const tripTravellers =
    document.getElementById("trip-travellers");

const tripForm =
    document.getElementById("trip-form");

const travellerForm =
    document.getElementById("traveller-form");

const travellerFields =
    document.getElementById("traveller-fields");

const editTravellerButton =
    document.getElementById("edit-traveller-btn");

const proceedPaymentButton =
    document.getElementById("proceed-payment-btn");


// ================= FORMAT PRICE =================

function formatBookingPrice(price) {

    return "₹" + Number(price).toLocaleString("en-IN");

}


// ================= GET TODAY'S DATE =================

function getBookingToday() {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(today.getMonth() + 1)
        .padStart(2, "0");

    const day = String(today.getDate())
        .padStart(2, "0");

    return `${year}-${month}-${day}`;

}


// ================= CHANGE MODAL =================

function changeBookingModal(modalId, currentModal, nextAction) {

    const modalElement = document.getElementById(modalId);

    modalElement.addEventListener(
        "hidden.bs.modal",

        function () {

            nextAction();

        },

        { once: true }

    );

    currentModal.hide();

}


// ================= EXPLORE BUTTON =================

exploreButtons.forEach(function (button) {

    button.addEventListener("click", function (event) {

        event.preventDefault();

        const packageId = this.dataset.id;

        selectedPackage = allPackages.find(function (item) {

            return item.id === packageId;

        });


        if (!selectedPackage) {

            alert("Package not found!");

            return;

        }


        // RESET PREVIOUS BOOKING

        bookingDetails = null;

        bookingAwaitingLogin = false;


        // DISPLAY PACKAGE

        displayPackageDetails();

        packageModal.show();

    });

});


// ================= DISPLAY PACKAGE DETAILS =================

function displayPackageDetails() {

    if (!selectedPackage) {

        return;

    }


    // PACKAGE IMAGE

    document.getElementById("package-image").src =
        selectedPackage.image;

    document.getElementById("package-image").alt =
        selectedPackage.name;


    // PACKAGE INFORMATION

    document.getElementById("package-name").textContent =
        selectedPackage.name;

    document.getElementById("package-category").textContent =
        selectedPackage.category;

    document.getElementById("package-location").textContent =
        selectedPackage.location;

    document.getElementById("package-description").textContent =
        selectedPackage.description;

    document.getElementById("package-duration").textContent =
        selectedPackage.duration;

    document.getElementById("package-difficulty").textContent =
        selectedPackage.difficulty || "Not Specified";

    document.getElementById("package-season").textContent =
        selectedPackage.season || "Check Availability";

    document.getElementById("package-price").textContent =
        formatBookingPrice(selectedPackage.price);


    // ================= DISPLAY FACILITIES =================

    const facilitiesContainer =
        document.getElementById("package-facilities");

    facilitiesContainer.innerHTML = "";


    const facilities = Array.isArray(selectedPackage.facilities)
        ? selectedPackage.facilities
        : [];


    facilities.forEach(function (facility) {

        const facilityColumn = document.createElement("div");

        facilityColumn.className = "col-12 col-sm-6";

        facilityColumn.innerHTML = `

            <div class="border rounded-3 p-3 h-100">

                <i class="bi bi-check-circle-fill
                          text-success me-2"></i>

                <span></span>

            </div>

        `;


        facilityColumn.querySelector("span").textContent =
            facility;

        facilitiesContainer.appendChild(facilityColumn);

    });

}


// ================= BOOK NOW BUTTON =================

bookNowButton.addEventListener("click", function (event) {

    event.preventDefault();

    if (!selectedPackage) {

        alert("Please select a package first!");

        return;

    }


    // DISPLAY PACKAGE IMAGE

    document.getElementById("trip-image").src =
        selectedPackage.image;

    document.getElementById("trip-image").alt =
        selectedPackage.name;


    // DISPLAY PACKAGE DETAILS

    document.getElementById("trip-name").textContent =
        selectedPackage.name;

    document.getElementById("trip-location").textContent =
        selectedPackage.location;

    document.getElementById("trip-duration").textContent =
        selectedPackage.duration;


    // RESET TRIP FORM

    tripForm.reset();

    bookingDetails = null;

    bookingAwaitingLogin = false;


    // PREVENT PAST DATES

    tripDate.min = getBookingToday();

    tripDate.value = "";


    // DEFAULT TRAVELLERS

    tripTravellers.min = "1";

    tripTravellers.max = "20";

    tripTravellers.value = "1";


    // CALCULATE PRICE

    calculateTripPrice();


    // OPEN TRIP MODAL

    changeBookingModal(

        "packageModal",

        packageModal,

        function () {

            tripModal.show();

        }

    );

});


// ================= CALCULATE TRIP PRICE =================

function calculateTripPrice() {

    if (!selectedPackage) {

        return;

    }


    const travellers = Number(tripTravellers.value);

    const price = Number(selectedPackage.price);


    // DISPLAY PRICE PER PERSON

    document.getElementById("trip-person-price").textContent =
        formatBookingPrice(price);


    // VALIDATE NUMBER OF TRAVELLERS

    if (
        !Number.isInteger(travellers) ||
        travellers < 1 ||
        travellers > 20
    ) {

        document.getElementById("trip-count").textContent =
            "—";

        document.getElementById("trip-total").textContent =
            "—";

        return;

    }


    // CALCULATE TOTAL

    const total = price * travellers;


    // DISPLAY TRAVELLER COUNT

    document.getElementById("trip-count").textContent =
        travellers;


    // DISPLAY TOTAL PRICE

    document.getElementById("trip-total").textContent =
        formatBookingPrice(total);

}


// ================= TRAVELLER INPUT EVENTS =================

tripTravellers.addEventListener(

    "input",

    calculateTripPrice

);

tripTravellers.addEventListener(

    "change",

    calculateTripPrice

);


// ================= CONTINUE BOOKING =================

tripForm.addEventListener("submit", function (event) {

    // PREVENT PAGE REFRESH

    event.preventDefault();


    if (!selectedPackage) {

        alert("Please select a package first!");

        return;

    }


    if (!tripForm.reportValidity()) {

        return;

    }


    // GET FORM VALUES

    const travellers = Number(tripTravellers.value);

    const selectedDate = tripDate.value;

    const price = Number(selectedPackage.price);


    // VALIDATE DATE

    if (!selectedDate) {

        alert("Please select your travel date!");

        return;

    }


    if (selectedDate < getBookingToday()) {

        alert("Please select a valid future or current date!");

        return;

    }


    // VALIDATE TRAVELLER COUNT

    if (
        !Number.isInteger(travellers) ||
        travellers < 1 ||
        travellers > 20
    ) {

        alert("Please select between 1 and 20 travellers!");

        return;

    }


    // VALIDATE PACKAGE PRICE

    if (!Number.isFinite(price) || price <= 0) {

        alert("Invalid package price!");

        return;

    }


    // ================= SAVE BOOKING INFORMATION =================

    bookingDetails = {

        packageId: selectedPackage.id,

        packageName: selectedPackage.name,

        location: selectedPackage.location,

        image: selectedPackage.image,

        duration: selectedPackage.duration,

        date: selectedDate,

        travellers: travellers,

        pricePerPerson: price,

        totalPrice: price * travellers

    };


    // ================= CHECK LOGIN =================

    const currentUser = getCurrentUser();


    if (!currentUser) {

        bookingAwaitingLogin = true;


        changeBookingModal(

            "tripModal",

            tripModal,

            function () {

                accountModal.show();

            }

        );

    } else {

        bookingAwaitingLogin = false;

        bookingDetails.customerEmail = currentUser.email;


        changeBookingModal(

            "tripModal",

            tripModal,

            function () {

                openTravellerDetails();

            }

        );

    }

});


// ================= RESUME BOOKING AFTER LOGIN =================

document.addEventListener("peaksLoginSuccess", function () {

    const currentUser = getCurrentUser();


    if (
        bookingAwaitingLogin &&
        bookingDetails &&
        currentUser
    ) {

        bookingAwaitingLogin = false;

        bookingDetails.customerEmail = currentUser.email;

        openTravellerDetails();

    }

});


// ================= HANDLE CANCELLED LOGIN =================

document.getElementById("accountModal")
    .addEventListener("hidden.bs.modal", function () {

        if (bookingAwaitingLogin && !getCurrentUser()) {

            bookingAwaitingLogin = false;

            bookingDetails = null;

            // RETURN TO TRIP PLANNING

            if (selectedPackage) {

                tripModal.show();

            }

        }

    });


// ================= OPEN TRAVELLER DETAILS =================

function openTravellerDetails() {

    const currentUser = getCurrentUser();


    if (!bookingDetails || !currentUser) {

        alert("Please login to continue your booking!");

        return;

    }


    if (
        bookingDetails.customerEmail &&
        bookingDetails.customerEmail !== currentUser.email
    ) {

        alert("Your booking session is no longer valid!");

        return;

    }


    bookingDetails.customerEmail = currentUser.email;


    // ================= PACKAGE INFORMATION =================

    document.getElementById("traveller-package-name")
        .textContent = bookingDetails.packageName;

    document.getElementById("traveller-package-location")
        .textContent = bookingDetails.location;

    document.getElementById("traveller-package-count")
        .textContent = bookingDetails.travellers + " Traveller(s)";

    document.getElementById("traveller-package-total")
        .textContent = formatBookingPrice(bookingDetails.totalPrice);


    // ================= RESET TRAVELLER FORM =================

    travellerForm.reset();

    travellerFields.innerHTML = "";


    // ================= GENERATE TRAVELLER FORMS =================

    for (let i = 1; i <= bookingDetails.travellers; i++) {

        const travellerCard = document.createElement("div");

        travellerCard.className =
            "border rounded-4 p-4 mb-4";


        travellerCard.innerHTML = `

            <h5 class="fw-bold text-success mb-3">

                <i class="bi bi-person-circle me-2"></i>

                Traveller ${i}

            </h5>

            <div class="row g-3">

                <!-- FULL NAME -->

                <div class="col-12">

                    <label for="traveller-name-${i}"
                           class="form-label fw-semibold">

                        Full Name

                    </label>

                    <input type="text"
                           id="traveller-name-${i}"
                           class="form-control py-3"
                           placeholder="Enter full name"
                           required>

                </div>


                <!-- AGE -->

                <div class="col-6">

                    <label for="traveller-age-${i}"
                           class="form-label fw-semibold">

                        Age

                    </label>

                    <input type="number"
                           id="traveller-age-${i}"
                           class="form-control py-3"
                           min="1"
                           max="100"
                           step="1"
                           placeholder="Enter age"
                           required>

                </div>


                <!-- GENDER -->

                <div class="col-6">

                    <label for="traveller-gender-${i}"
                           class="form-label fw-semibold">

                        Gender

                    </label>

                    <select id="traveller-gender-${i}"
                            class="form-select py-3"
                            required>

                        <option value="">

                            Select Gender

                        </option>

                        <option value="Male">

                            Male

                        </option>

                        <option value="Female">

                            Female

                        </option>

                        <option value="Other">

                            Other

                        </option>

                        <option value="Prefer not to say">

                            Prefer not to say

                        </option>

                    </select>

                </div>

            </div>

        `;


        travellerFields.appendChild(travellerCard);


        // RESTORE PREVIOUS TRAVELLER DETAILS

        const previousTraveller =
            bookingDetails.travellerList?.[i - 1];


        if (previousTraveller) {

            document.getElementById(
                `traveller-name-${i}`
            ).value = previousTraveller.name;

            document.getElementById(
                `traveller-age-${i}`
            ).value = previousTraveller.age;

            document.getElementById(
                `traveller-gender-${i}`
            ).value = previousTraveller.gender;

        } else if (i === 1) {

            document.getElementById(
                "traveller-name-1"
            ).value = currentUser.name || "";

        }

    }


    // RESTORE EMERGENCY CONTACT

    if (bookingDetails.emergencyContact) {

        document.getElementById("emergency-name").value =
            bookingDetails.emergencyContact.name;

        document.getElementById("emergency-mobile").value =
            bookingDetails.emergencyContact.mobile;

    }


    // OPEN TRAVELLER MODAL

    travellerModal.show();

}


// ================= SAVE TRAVELLER DETAILS =================

travellerForm.addEventListener("submit", function (event) {

    event.preventDefault();


    const currentUser = getCurrentUser();


    if (
        !bookingDetails ||
        !currentUser ||
        bookingDetails.customerEmail !== currentUser.email
    ) {

        alert("Please complete your booking and login first!");

        return;

    }


    if (!travellerForm.reportValidity()) {

        return;

    }


    // CREATE TRAVELLER ARRAY

    const travellerList = [];


    // COLLECT EVERY TRAVELLER

    for (let i = 1; i <= bookingDetails.travellers; i++) {

        const name = document.getElementById(
            `traveller-name-${i}`
        ).value.trim();


        const age = Number(document.getElementById(
            `traveller-age-${i}`
        ).value);


        const gender = document.getElementById(
            `traveller-gender-${i}`
        ).value;


        // VALIDATE NAME

        if (!name) {

            alert(`Please enter the name of Traveller ${i}!`);

            return;

        }


        // VALIDATE AGE

        if (
            !Number.isInteger(age) ||
            age < 1 ||
            age > 100
        ) {

            alert(`Please enter a valid age for Traveller ${i}!`);

            return;

        }


        // VALIDATE GENDER

        if (!gender) {

            alert(`Please select gender for Traveller ${i}!`);

            return;

        }


        // SAVE TRAVELLER

        travellerList.push({

            name: name,

            age: age,

            gender: gender

        });

    }


    // ================= EMERGENCY CONTACT =================

    const emergencyName = document.getElementById(
        "emergency-name"
    ).value.trim();


    const emergencyMobile = document.getElementById(
        "emergency-mobile"
    ).value.trim();


    // VALIDATE EMERGENCY NAME

    if (!emergencyName) {

        alert("Please enter the emergency contact name!");

        return;

    }


    // VALIDATE EMERGENCY MOBILE

    if (!/^[0-9]{10}$/.test(emergencyMobile)) {

        alert("Please enter a valid 10-digit mobile number!");

        return;

    }


    // ================= SAVE ALL DETAILS =================

    bookingDetails.travellerList = travellerList;


    bookingDetails.emergencyContact = {

        name: emergencyName,

        mobile: emergencyMobile

    };


    bookingDetails.customerEmail = currentUser.email;


    // REMOVE ANY PREVIOUS PAYMENT DATA

    delete bookingDetails.payment;


    // ================= OPEN BOOKING SUMMARY =================

    changeBookingModal(

        "travellerModal",

        travellerModal,

        function () {

            openBookingSummary();

        }

    );

});


// ================= OPEN BOOKING SUMMARY =================

function openBookingSummary() {

    const currentUser = getCurrentUser();


    // VALIDATE BOOKING

    if (
        !bookingDetails ||
        !currentUser ||
        !Array.isArray(bookingDetails.travellerList) ||
        !bookingDetails.emergencyContact ||
        bookingDetails.customerEmail !== currentUser.email ||
        bookingDetails.travellerList.length !== bookingDetails.travellers
    ) {

        alert("Please complete your booking details!");

        return;

    }


    // ================= PACKAGE DETAILS =================

    document.getElementById("summary-image").src =
        bookingDetails.image;

    document.getElementById("summary-image").alt =
        bookingDetails.packageName;

    document.getElementById("summary-name").textContent =
        bookingDetails.packageName;

    document.getElementById("summary-location").textContent =
        bookingDetails.location;

    document.getElementById("summary-duration").textContent =
        bookingDetails.duration;


    // ================= FORMAT TRAVEL DATE =================

    const formattedDate = new Date(

        bookingDetails.date + "T00:00:00"

    ).toLocaleDateString("en-IN", {

        day: "numeric",

        month: "long",

        year: "numeric"

    });


    document.getElementById("summary-date").textContent =
        formattedDate;


    document.getElementById("summary-count").textContent =
        bookingDetails.travellers + " Traveller(s)";


    // ================= DISPLAY TRAVELLERS =================

    const summaryTravellers =
        document.getElementById("summary-travellers");


    summaryTravellers.innerHTML = "";


    bookingDetails.travellerList.forEach(function (traveller, index) {

        const travellerCard = document.createElement("div");


        travellerCard.className =
            "border rounded-3 p-3 mb-3";


        travellerCard.innerHTML = `

            <div class="d-flex align-items-center gap-3">

                <i class="bi bi-person-circle
                          text-success fs-2"></i>

                <div>

                    <small class="text-secondary">

                        Traveller ${index + 1}

                    </small>

                    <h6 class="fw-bold mb-1"></h6>

                    <p class="text-secondary small mb-0"></p>

                </div>

            </div>

        `;


        travellerCard.querySelector("h6").textContent =
            traveller.name;


        travellerCard.querySelector("p").textContent =
            traveller.age + " Years | " + traveller.gender;


        summaryTravellers.appendChild(travellerCard);

    });


    // ================= EMERGENCY CONTACT =================

    document.getElementById("summary-emergency-name")
        .textContent = bookingDetails.emergencyContact.name;


    document.getElementById("summary-emergency-mobile")
        .textContent = "+91 " + bookingDetails.emergencyContact.mobile;


    // ================= ACCOUNT DETAILS =================

    document.getElementById("summary-email").textContent =
        bookingDetails.customerEmail;


    // ================= PRICE SUMMARY =================

    document.getElementById("summary-price").textContent =
        formatBookingPrice(bookingDetails.pricePerPerson);


    document.getElementById("summary-price-count").textContent =
        bookingDetails.travellers;


    document.getElementById("summary-total").textContent =
        formatBookingPrice(bookingDetails.totalPrice);


    // ================= SHOW BOOKING SUMMARY =================

    bookingModal.show();

}


// ================= EDIT TRAVELLER DETAILS =================

editTravellerButton.addEventListener("click", function (event) {

    event.preventDefault();


    const currentUser = getCurrentUser();


    if (
        !bookingDetails ||
        !currentUser ||
        bookingDetails.customerEmail !== currentUser.email
    ) {

        alert("Your booking session is no longer valid!");

        return;

    }


    // RETURN TO TRAVELLER DETAILS

    changeBookingModal(

        "bookingModal",

        bookingModal,

        function () {

            openTravellerDetails();

        }

    );

});


// ================= PROCEED TO PAYMENT =================

proceedPaymentButton.addEventListener("click", function (event) {

    event.preventDefault();


    const currentUser = getCurrentUser();


    if (
        !bookingDetails ||
        !currentUser ||
        !Array.isArray(bookingDetails.travellerList) ||
        !bookingDetails.emergencyContact ||
        bookingDetails.customerEmail !== currentUser.email ||
        bookingDetails.travellerList.length !== bookingDetails.travellers
    ) {

        alert("Please complete your booking first!");

        return;

    }


    // CHECK PAYMENT SYSTEM

    if (typeof openPaymentModal !== "function") {

        alert("Payment system is not available!");

        return;

    }


    // OPEN PAYMENT MODAL

    openPaymentModal();

});


// ================= END BOOKING SYSTEM =================