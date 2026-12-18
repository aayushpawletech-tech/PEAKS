// ================= MY BOOKINGS MODAL =================

const myBookingsModal = bootstrap.Modal.getOrCreateInstance(
    document.getElementById("myBookingsModal")
);


// ================= GET HTML ELEMENTS =================

const myBookingsButton =
    document.getElementById("my-bookings-btn");

const myBookingsList =
    document.getElementById("my-bookings-list");

const myBookingsCount =
    document.getElementById("my-bookings-count");


// ================= LOGIN STATUS =================

let bookingsAwaitingLogin = false;


// ================= GET SAVED BOOKINGS =================

function getAllSavedBookings() {

    try {

        const bookings = JSON.parse(
            localStorage.getItem("peaksBookings") || "[]"
        );

        return Array.isArray(bookings) ? bookings : [];

    } catch (error) {

        console.error("Unable to read bookings:", error);

        return [];

    }

}


// ================= GET CURRENT USER BOOKINGS =================

function getCurrentUserBookings() {

    const currentUser = getCurrentUser();

    if (!currentUser) {

        return [];

    }

    const bookings = getAllSavedBookings();

    return bookings.filter(function (booking) {

        return booking.customerEmail === currentUser.email;

    });

}


// ================= MY BOOKINGS BUTTON =================

myBookingsButton.addEventListener("click", function (event) {

    event.preventDefault();

    const currentUser = getCurrentUser();

    // CHECK LOGIN

    if (!currentUser) {

        bookingsAwaitingLogin = true;

        accountModal.show();

        return;

    }

    // DISPLAY BOOKINGS

    displayMyBookings();

    myBookingsModal.show();

});


// ================= OPEN BOOKINGS AFTER LOGIN =================

document.addEventListener("peaksLoginSuccess", function () {

    if (bookingsAwaitingLogin && getCurrentUser()) {

        bookingsAwaitingLogin = false;

        displayMyBookings();

        myBookingsModal.show();

    }

});


// ================= CANCEL LOGIN =================

document.getElementById("accountModal")
    .addEventListener("hidden.bs.modal", function () {

        if (!getCurrentUser()) {

            bookingsAwaitingLogin = false;

        }

    });


// ================= DISPLAY MY BOOKINGS =================

function displayMyBookings() {

    const bookings = getCurrentUserBookings();

    myBookingsList.innerHTML = "";

    myBookingsCount.textContent = bookings.length;


    // ================= NO BOOKINGS =================

    if (bookings.length === 0) {

        myBookingsList.innerHTML = `

            <div class="text-center py-5">

                <i class="bi bi-ticket-perforated
                          display-1 text-success"></i>

                <h4 class="fw-bold mt-4">

                    No Bookings Yet

                </h4>

                <p class="text-secondary">

                    Your next adventure is waiting for you.

                </p>

                <button type="button"
                        class="btn btn-success rounded-pill px-4"
                        data-bs-dismiss="modal">

                    Explore Adventures

                </button>

            </div>

        `;

        return;

    }


    // ================= SORT BOOKINGS =================

    bookings.sort(function (a, b) {

        return new Date(b.bookedOn) - new Date(a.bookedOn);

    });


    // ================= CREATE BOOKING CARDS =================

    bookings.forEach(function (booking) {

        const bookingCard = document.createElement("div");

        bookingCard.className =
            "card border shadow-sm rounded-4 mb-4 overflow-hidden";

        bookingCard.innerHTML = `

            <div class="row g-0">

                <!-- PACKAGE IMAGE -->

                <div class="col-12 col-lg-4">

                    <img class="booking-image w-100 h-100
                                object-fit-cover"
                         style="min-height: 260px;"
                         alt="Adventure Package">

                </div>

                <!-- BOOKING DETAILS -->

                <div class="col-12 col-lg-8">

                    <div class="card-body p-4">

                        <div class="d-flex justify-content-between
                                    align-items-start flex-wrap gap-2">

                            <h4 class="booking-name
                                       fw-bold text-success">
                            </h4>

                            <span class="badge bg-success
                                         rounded-pill px-3 py-2">

                                Demo Confirmed

                            </span>

                        </div>

                        <!-- LOCATION -->

                        <p class="text-secondary">

                            <i class="bi bi-geo-alt-fill
                                      text-danger me-2"></i>

                            <span class="booking-location"></span>

                        </p>

                        <hr>

                        <div class="row g-3">

                            <!-- BOOKING ID -->

                            <div class="col-12">

                                <small class="text-secondary">

                                    Booking ID

                                </small>

                                <h6 class="booking-id
                                           fw-bold text-break">
                                </h6>

                            </div>

                            <!-- TRAVEL DATE -->

                            <div class="col-6">

                                <small class="text-secondary">

                                    Travel Date

                                </small>

                                <h6 class="booking-date fw-bold"></h6>

                            </div>

                            <!-- TRAVELLERS -->

                            <div class="col-6">

                                <small class="text-secondary">

                                    Travellers

                                </small>

                                <h6 class="booking-count fw-bold"></h6>

                            </div>

                            <!-- DURATION -->

                            <div class="col-6">

                                <small class="text-secondary">

                                    Duration

                                </small>

                                <h6 class="booking-duration fw-bold"></h6>

                            </div>

                            <!-- PAYMENT METHOD -->

                            <div class="col-6">

                                <small class="text-secondary">

                                    Payment Method

                                </small>

                                <h6 class="booking-method fw-bold"></h6>

                            </div>

                        </div>

                        <hr>

                        <!-- PAYMENT AMOUNT -->

                        <div class="d-flex justify-content-between
                                    align-items-center flex-wrap gap-3">

                            <div>

                                <small class="text-secondary">

                                    Demo Payment Amount

                                </small>

                                <h4 class="booking-amount
                                           fw-bold text-success mb-0">
                                </h4>

                            </div>

                            <span class="badge bg-success-subtle
                                         text-success rounded-pill p-3">

                                <i class="bi bi-check-circle-fill me-1"></i>

                                Demo Paid

                            </span>

                        </div>

                    </div>

                </div>

            </div>

        `;


        // ================= DISPLAY PACKAGE IMAGE =================

        bookingCard.querySelector(".booking-image").src =
            booking.image;

        bookingCard.querySelector(".booking-image").alt =
            booking.packageName;


        // ================= DISPLAY PACKAGE DETAILS =================

        bookingCard.querySelector(".booking-name").textContent =
            booking.packageName;

        bookingCard.querySelector(".booking-location").textContent =
            booking.location;

        bookingCard.querySelector(".booking-id").textContent =
            booking.bookingId;


        // ================= FORMAT TRAVEL DATE =================

        const formattedDate = new Date(

            booking.date + "T00:00:00"

        ).toLocaleDateString("en-IN", {

            day: "numeric",

            month: "long",

            year: "numeric"

        });


        // ================= DISPLAY TRAVEL DETAILS =================

        bookingCard.querySelector(".booking-date").textContent =
            formattedDate;

        bookingCard.querySelector(".booking-count").textContent =
            booking.travellers + " Traveller(s)";

        bookingCard.querySelector(".booking-duration").textContent =
            booking.duration;


        // ================= DISPLAY PAYMENT DETAILS =================

        bookingCard.querySelector(".booking-method").textContent =
            booking.payment?.method || "Not Available";

        bookingCard.querySelector(".booking-amount").textContent =
            formatBookingPrice(booking.totalPrice);


        // ================= ADD BOOKING CARD =================

        myBookingsList.appendChild(bookingCard);

    });

}


// ================= END MY BOOKINGS SYSTEM =================