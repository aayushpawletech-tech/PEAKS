// ================= PAYMENT MODAL =================

const paymentModal = bootstrap.Modal.getOrCreateInstance(
    document.getElementById("paymentModal")
);

const successModal = bootstrap.Modal.getOrCreateInstance(
    document.getElementById("successModal")
);


// ================= GET HTML ELEMENTS =================

const paymentForm = document.getElementById("payment-form");

const payNowButton = document.getElementById("pay-now-btn");

const backSummaryButton = document.getElementById("back-summary-btn");


// ================= PAYMENT VARIABLES =================

let paymentDetails = null;

let paymentProcessing = false;


// ================= OPEN PAYMENT MODAL =================

function openPaymentModal() {

    const currentUser = getCurrentUser();

    if (
        !bookingDetails ||
        !currentUser ||
        bookingDetails.customerEmail !== currentUser.email ||
        !bookingDetails.travellerList ||
        !bookingDetails.emergencyContact
    ) {

        alert("Please complete your booking details first!");

        return;

    }


    // RESET PAYMENT FORM

    paymentForm.reset();

    paymentDetails = null;

    paymentProcessing = false;

    payNowButton.disabled = false;

    backSummaryButton.disabled = false;


    // DISPLAY PACKAGE DETAILS

    document.getElementById("payment-package-name").textContent =
        bookingDetails.packageName;

    document.getElementById("payment-travellers").textContent =
        bookingDetails.travellers + " Traveller(s)";

    document.getElementById("payment-duration").textContent =
        bookingDetails.duration;

    document.getElementById("payment-total").textContent =
        formatBookingPrice(bookingDetails.totalPrice);


    // UPDATE PAYMENT BUTTON

    payNowButton.textContent =
        "Pay Now - " + formatBookingPrice(bookingDetails.totalPrice);


    // CLOSE BOOKING SUMMARY AND OPEN PAYMENT

    document.getElementById("bookingModal")
        .addEventListener("hidden.bs.modal", function () {

            paymentModal.show();

        }, { once: true });

    bookingModal.hide();

}


// ================= BACK TO BOOKING SUMMARY =================

backSummaryButton.addEventListener("click", function (event) {

    event.preventDefault();

    if (paymentProcessing) {

        return;

    }

    document.getElementById("paymentModal")
        .addEventListener("hidden.bs.modal", function () {

            openBookingSummary();

        }, { once: true });

    paymentModal.hide();

});


// ================= PREVENT CLOSING DURING PAYMENT =================

document.getElementById("paymentModal")
    .addEventListener("hide.bs.modal", function (event) {

        if (paymentProcessing) {

            event.preventDefault();

        }

    });


// ================= PROCESS PAYMENT =================

paymentForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const currentUser = getCurrentUser();


    // VALIDATE BOOKING

    if (
        !bookingDetails ||
        !currentUser ||
        bookingDetails.customerEmail !== currentUser.email
    ) {

        alert("Your booking session is invalid!");

        return;

    }


    // PREVENT DOUBLE PAYMENT

    if (paymentProcessing) {

        return;

    }


    // GET SELECTED PAYMENT METHOD

    const selectedMethod = paymentForm.querySelector(
        'input[name="payment-method"]:checked'
    );


    // VALIDATE PAYMENT METHOD

    if (!selectedMethod) {

        alert("Please select a payment method!");

        return;

    }

    const paymentMethod = selectedMethod.value;

    const pendingBooking = bookingDetails;


    // START PAYMENT PROCESSING

    paymentProcessing = true;

    payNowButton.disabled = true;

    backSummaryButton.disabled = true;


    // DISPLAY LOADING SPINNER

    payNowButton.innerHTML = `

        <span class="spinner-border spinner-border-sm me-2"></span>

        Processing Demo Payment...

    `;


    // ================= SIMULATE PAYMENT =================

    setTimeout(function () {

        const activeUser = getCurrentUser();

        if (
            !activeUser ||
            bookingDetails !== pendingBooking ||
            pendingBooking.customerEmail !== activeUser.email
        ) {

            paymentProcessing = false;

            payNowButton.disabled = false;

            backSummaryButton.disabled = false;

            payNowButton.textContent = "Retry Payment";

            alert("Your booking session has expired!");

            return;

        }


        // GENERATE TRANSACTION ID

        const transactionId =
            "DEMO-" +
            Date.now() +
            "-" +
            Math.random().toString(36)
                .substring(2, 8).toUpperCase();


        // CREATE PAYMENT DETAILS

        paymentDetails = {

            transactionId: transactionId,

            method: paymentMethod,

            amount: pendingBooking.totalPrice,

            status: "Demo Successful",

            paymentDate: new Date().toISOString()

        };


        // ADD PAYMENT TO BOOKING

        pendingBooking.payment = paymentDetails;


        // SAVE FINAL BOOKING

        let finalBooking;

        try {

            finalBooking = savePaymentBooking();

            if (!finalBooking) {

                throw new Error("Unable to save booking.");

            }

        } catch (error) {

            console.error(error);

            paymentProcessing = false;

            payNowButton.disabled = false;

            backSummaryButton.disabled = false;

            payNowButton.textContent = "Retry Payment";

            alert("Unable to save your booking. Please try again!");

            return;

        }


        // DISPLAY PAYMENT SUCCESS

        payNowButton.innerHTML = `

            <i class="bi bi-check-circle-fill me-2"></i>

            Demo Payment Successful

        `;


        // OPEN BOOKING CONFIRMATION

        document.getElementById("paymentModal")
            .addEventListener("hidden.bs.modal", function () {

                openSuccessModal(finalBooking);

            }, { once: true });


        paymentProcessing = false;

        backSummaryButton.disabled = false;

        paymentModal.hide();

    }, 1500);

});


// ================= GET SAVED BOOKINGS =================

function getPaymentBookings() {

    const bookings = JSON.parse(
        localStorage.getItem("peaksBookings") || "[]"
    );

    if (!Array.isArray(bookings)) {

        throw new Error("Invalid booking storage.");

    }

    return bookings;

}


// ================= SAVE FINAL BOOKING =================

function savePaymentBooking() {

    const currentUser = getCurrentUser();

    if (
        !bookingDetails ||
        !bookingDetails.payment ||
        !currentUser ||
        bookingDetails.customerEmail !== currentUser.email
    ) {

        return null;

    }


    // GET PREVIOUS BOOKINGS

    const bookings = getPaymentBookings();


    // PREVENT DUPLICATE BOOKING

    const existingBooking = bookings.find(function (item) {

        return item.payment?.transactionId ===
            bookingDetails.payment.transactionId;

    });

    if (existingBooking) {

        return existingBooking;

    }


    // GENERATE BOOKING ID

    const bookingId =
        "PEAKS-" +
        Date.now().toString(36).toUpperCase() +
        "-" +
        Math.random().toString(36)
            .substring(2, 8).toUpperCase();


    // CREATE FINAL BOOKING OBJECT

    const finalBooking = {

        bookingId: bookingId,

        packageId: bookingDetails.packageId,

        packageName: bookingDetails.packageName,

        location: bookingDetails.location,

        image: bookingDetails.image,

        duration: bookingDetails.duration,

        date: bookingDetails.date,

        travellers: bookingDetails.travellers,

        pricePerPerson: bookingDetails.pricePerPerson,

        totalPrice: bookingDetails.totalPrice,

        customerEmail: currentUser.email,

        payment: bookingDetails.payment,

        bookingStatus: "Demo Confirmed",

        bookedOn: new Date().toISOString()

    };


    // ADD NEW BOOKING

    bookings.push(finalBooking);


    // SAVE IN LOCAL STORAGE

    localStorage.setItem(

        "peaksBookings",

        JSON.stringify(bookings)

    );


    return finalBooking;

}


// ================= BOOKING SUCCESS MODAL =================

function openSuccessModal(finalBooking) {

    if (!finalBooking) {

        return;

    }


    // DISPLAY BOOKING ID

    document.getElementById("success-booking-id").textContent =
        finalBooking.bookingId;


    // DISPLAY PACKAGE NAME

    document.getElementById("success-package").textContent =
        finalBooking.packageName;


    // FORMAT TRAVEL DATE

    const formattedDate = new Date(

        finalBooking.date + "T00:00:00"

    ).toLocaleDateString("en-IN", {

        day: "numeric",

        month: "long",

        year: "numeric"

    });


    // DISPLAY TRAVEL DATE

    document.getElementById("success-date").textContent =
        formattedDate;


    // DISPLAY TRAVELLERS

    document.getElementById("success-travellers").textContent =
        finalBooking.travellers;


    // DISPLAY PAYMENT METHOD

    document.getElementById("success-method").textContent =
        finalBooking.payment.method;


    // DISPLAY TOTAL AMOUNT

    document.getElementById("success-amount").textContent =
        formatBookingPrice(finalBooking.totalPrice);


    // RESET BOOKING VARIABLES

    selectedPackage = null;

    bookingDetails = null;

    paymentDetails = null;

    bookingAwaitingLogin = false;

    paymentProcessing = false;


    // SHOW SUCCESS MODAL

    successModal.show();

}


// ================= END PAYMENT SYSTEM =================