
document.addEventListener("DOMContentLoaded", function () {

    /* =========================================================
       ELEMENTS
    ========================================================== */

    const sidebar = document.getElementById("adminSidebar");
    const hamburger = document.getElementById("hamburger");
    const closeButton = document.getElementById("sidebarClose");
    const overlay = document.getElementById("sidebarOverlay");
    const logoutButton = document.getElementById("logoutButton");
    const adminEmail = document.getElementById("adminEmail");


    console.log("=================================");
    console.log("ADMIN JS LOADED");
    console.log("Sidebar:", sidebar);
    console.log("Hamburger:", hamburger);
    console.log("Close Button:", closeButton);
    console.log("Overlay:", overlay);
    console.log("Logout:", logoutButton);
    console.log("Email:", adminEmail);
    console.log("=================================");


    /* =========================================================
       LOAD USER EMAIL
    ========================================================== */

    if (adminEmail) {

        const savedEmail =
            localStorage.getItem("stacklyUserEmail") ||
            localStorage.getItem("adminEmail") ||
            localStorage.getItem("userEmail") ||
            localStorage.getItem("loggedInUser");

        if (savedEmail) {

            adminEmail.textContent = savedEmail;

            console.log(
                "User email loaded:",
                savedEmail
            );

        } else {

            adminEmail.textContent =
                "admin@example.com";

            console.log(
                "No saved email found."
            );

        }

    }


    /* =========================================================
       OPEN SIDEBAR
    ========================================================== */

    function openSidebar() {

        if (!sidebar || !overlay) {
            return;
        }

        sidebar.classList.add("active");
        overlay.classList.add("active");

        document.body.classList.add(
            "sidebar-open"
        );

        console.log("Sidebar opened");

    }


    /* =========================================================
       CLOSE SIDEBAR
    ========================================================== */

    function closeSidebar() {

        if (!sidebar || !overlay) {
            return;
        }

        sidebar.classList.remove("active");
        overlay.classList.remove("active");

        document.body.classList.remove(
            "sidebar-open"
        );

        console.log("Sidebar closed");

    }


    /* =========================================================
       HAMBURGER BUTTON
    ========================================================== */

    if (hamburger) {

        hamburger.addEventListener(
            "click",
            function (e) {

                e.preventDefault();
                e.stopPropagation();

                openSidebar();

            }
        );

    }


    /* =========================================================
       X CLOSE BUTTON
    ========================================================== */

    if (closeButton) {

        closeButton.addEventListener(
            "click",
            function (e) {

                e.preventDefault();
                e.stopPropagation();

                closeSidebar();

            }
        );

    }


    /* =========================================================
       OVERLAY CLICK
    ========================================================== */

    if (overlay) {

        overlay.addEventListener(
            "click",
            function (e) {

                e.preventDefault();

                closeSidebar();

            }
        );

    }


    /* =========================================================
       ESC KEY
    ========================================================== */

    document.addEventListener(
        "keydown",
        function (e) {

            if (e.key === "Escape") {

                closeSidebar();

            }

        }
    );


    /* =========================================================
       SIDEBAR LINKS
       CLOSE SIDEBAR ON MOBILE
    ========================================================== */

    const sidebarLinks =
        document.querySelectorAll(
            ".sidebar-link"
        );


    sidebarLinks.forEach(
        function (link) {

            link.addEventListener(
                "click",
                function () {

                    if (
                        window.innerWidth <= 992
                    ) {

                        closeSidebar();

                    }

                }
            );

        }
    );


    /* =========================================================
       LOGOUT
    ========================================================== */

    if (logoutButton) {

        logoutButton.addEventListener(
            "click",
            function (e) {

                e.preventDefault();
                e.stopPropagation();

                closeSidebar();


                /* REMOVE ALL LOGIN DATA */

                localStorage.removeItem(
                    "stacklyUserEmail"
                );

                localStorage.removeItem(
                    "adminEmail"
                );

                localStorage.removeItem(
                    "userEmail"
                );

                localStorage.removeItem(
                    "loggedInUser"
                );

                localStorage.removeItem(
                    "userRole"
                );


                console.log(
                    "Admin logged out"
                );


                /* REDIRECT */

                window.location.href =
                    "login.html";

            }
        );

    }


    /* =========================================================
       WINDOW RESIZE
       RESET SIDEBAR ON DESKTOP
    ========================================================== */

    window.addEventListener(
        "resize",
        function () {

            if (
                window.innerWidth > 992
            ) {

                closeSidebar();

            }

        }
    );


    /* =========================================================
       PREVENT BODY SCROLL WHEN SIDEBAR IS OPEN
    ========================================================== */

    function updateBodyScroll() {

        if (
            window.innerWidth <= 992 &&
            sidebar &&
            sidebar.classList.contains("active")
        ) {

            document.body.style.overflow =
                "hidden";

        } else {

            document.body.style.overflow =
                "";

        }

    }


    /* =========================================================
       OBSERVE SIDEBAR CLASS CHANGES
    ========================================================== */

    if (sidebar) {

        const observer =
            new MutationObserver(
                function () {

                    updateBodyScroll();

                }
            );


        observer.observe(
            sidebar,
            {
                attributes: true,
                attributeFilter: ["class"]
            }
        );

    }


    /* =========================================================
       INITIAL BODY STATE
    ========================================================== */

    updateBodyScroll();


});

/* =========================================================
   ADMIN SETTINGS - SAVE & RESET
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       BUTTONS
    ===================================================== */

    const saveButton = document.querySelector(
        ".admin-settings-save-btn"
    );

    const resetButton = document.querySelector(
        ".admin-settings-reset-btn"
    );


    /* =====================================================
       SAVE CHANGES
    ===================================================== */

    if (saveButton) {

        saveButton.addEventListener("click", function () {

            const originalContent = saveButton.innerHTML;

            /* Loading state */

            saveButton.innerHTML = `
                <i class="fa-solid fa-spinner fa-spin"></i>
                Saving...
            `;

            saveButton.disabled = true;


            /* Simulate save */

            setTimeout(function () {

                saveButton.innerHTML = `
                    <i class="fa-solid fa-check"></i>
                    Saved
                `;


                showSettingsMessage(
                    "success",
                    "Settings saved successfully!",
                    "Your notification preferences have been updated."
                );


                /* Restore button */

                setTimeout(function () {

                    saveButton.innerHTML = originalContent;

                    saveButton.disabled = false;

                }, 2500);


            }, 800);

        });

    }



    /* =====================================================
       RESET DEFAULTS
    ===================================================== */

    if (resetButton) {

        resetButton.addEventListener("click", function () {

            const originalContent = resetButton.innerHTML;

            /* Loading state */

            resetButton.innerHTML = `
                <i class="fa-solid fa-spinner fa-spin"></i>
                Resetting...
            `;

            resetButton.disabled = true;


            /* Reset all checkboxes */

            const checkboxes = document.querySelectorAll(
                ".admin-settings-page input[type='checkbox']"
            );


            checkboxes.forEach(function (checkbox, index) {

                /*
                    Default checkbox states

                    0  Equipment Updates       ON
                    1  Seller Activity          ON
                    2  Order Updates            ON
                    3  Critical Alerts          ON

                    4  Email Notifications     ON
                    5  Push Notifications      ON
                    6  SMS Notifications       OFF
                    7  Emergency Alerts        ON

                    8  New Customer Registration ON
                    9  Seller Verification      ON
                    10 Payment Updates          ON
                    11 Support Requests         OFF

                    12 Quiet Hours              OFF
                */

                const defaultStates = [
                    true,
                    true,
                    true,
                    true,

                    true,
                    true,
                    false,
                    true,

                    true,
                    true,
                    true,
                    false,

                    false
                ];

                checkbox.checked = defaultStates[index];

            });



            /* =================================================
               RESET EMAIL DIGEST
            ================================================= */

            const digestFrequency = document.querySelector(
                ".admin-settings-form-group:nth-of-type(1) select"
            );

            const selects = document.querySelectorAll(
                ".admin-settings-form-group select"
            );


            if (selects.length >= 2) {

                /* Digest Frequency */

                selects[0].value = "Every day";


                /* Delivery Time */

                selects[1].value = "09:00 AM";

            }



            /* =================================================
               RESET QUIET HOURS
            ================================================= */

            const timeInputs = document.querySelectorAll(
                ".admin-settings-time-row input[type='time']"
            );


            if (timeInputs.length >= 2) {

                timeInputs[0].value = "10:00";

                timeInputs[1].value = "07:00";

            }



            /* =================================================
               SHOW RESET MESSAGE
            ================================================= */

            setTimeout(function () {

                resetButton.innerHTML = `
                    <i class="fa-solid fa-check"></i>
                    Reset Done
                `;


                showSettingsMessage(
                    "reset",
                    "Settings reset successfully!",
                    "All notification preferences have been restored to their defaults."
                );


            }, 600);



            /* =================================================
               RESTORE RESET BUTTON
            ================================================= */

            setTimeout(function () {

                resetButton.innerHTML = originalContent;

                resetButton.disabled = false;

            }, 2500);

        });

    }



    /* =====================================================
       MESSAGE FUNCTION
    ===================================================== */

    function showSettingsMessage(
        type,
        title,
        description
    ) {

        /* Remove existing message */

        const existingMessage = document.querySelector(
            ".settings-save-message"
        );

        if (existingMessage) {

            existingMessage.remove();

        }


        /* Create message */

        const message = document.createElement("div");

        message.className =
            "settings-save-message " + type;


        /* Icon */

        const icon =
            type === "reset"
                ? "fa-rotate-left"
                : "fa-circle-check";


        message.innerHTML = `
            <i class="fa-solid ${icon}"></i>

            <div>

                <strong>
                    ${title}
                </strong>

                <span>
                    ${description}
                </span>

            </div>
        `;


        document.body.appendChild(message);


        /* Show */

        setTimeout(function () {

            message.classList.add("show");

        }, 50);


        /* Hide */

        setTimeout(function () {

            message.classList.remove("show");


            setTimeout(function () {

                message.remove();

            }, 400);

        }, 3000);

    }

});