/* =========================================================
   STACKLY LOGIN & SIGNUP JAVASCRIPT
========================================================= */


/* =========================================================
   ELEMENTS
========================================================= */

const loginTab =
    document.getElementById("loginTab");

const signupTab =
    document.getElementById("signupTab");

const loginForm =
    document.getElementById("loginForm");

const signupForm =
    document.getElementById("signupForm");

const switchSignup =
    document.getElementById("switchSignup");

const switchLogin =
    document.getElementById("switchLogin");

const formTitle =
    document.getElementById("formTitle");

const formSubtitle =
    document.getElementById("formSubtitle");

const formMessage =
    document.getElementById("formMessage");


/* =========================================================
   SHOW MESSAGE
========================================================= */

function showMessage(message, type) {

    formMessage.textContent = message;

    formMessage.className =
        "form-message show " + type;

}


function clearMessage() {

    formMessage.textContent = "";

    formMessage.className =
        "form-message";

}


/* =========================================================
   EMAIL VALIDATION
========================================================= */

function isValidEmail(email) {

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    return emailPattern.test(email);

}


/* =========================================================
   NAME VALIDATION
   ONLY ALPHABETS + SPACES
========================================================= */

function isValidName(name) {

    const namePattern =
        /^[A-Za-z]+(?:\s[A-Za-z]+)*$/;

    return namePattern.test(name);

}


/* =========================================================
   SWITCH TO LOGIN
========================================================= */

function showLogin() {

    loginTab.classList.add("active");

    signupTab.classList.remove("active");

    loginForm.classList.add("active");

    signupForm.classList.remove("active");


    formTitle.textContent =
        "Welcome Back";

    formSubtitle.textContent =
        "Login to continue to your marketplace account.";

    clearMessage();

}


/* =========================================================
   SWITCH TO SIGNUP
========================================================= */

function showSignup() {

    signupTab.classList.add("active");

    loginTab.classList.remove("active");

    signupForm.classList.add("active");

    loginForm.classList.remove("active");


    formTitle.textContent =
        "Create Your Account";

    formSubtitle.textContent =
        "Join Stackly and discover better farming solutions.";

    clearMessage();

}


/* =========================================================
   TAB EVENTS
========================================================= */

if (loginTab) {

    loginTab.addEventListener(
        "click",
        showLogin
    );

}


if (signupTab) {

    signupTab.addEventListener(
        "click",
        showSignup
    );

}


if (switchSignup) {

    switchSignup.addEventListener(
        "click",
        showSignup
    );

}


if (switchLogin) {

    switchLogin.addEventListener(
        "click",
        showLogin
    );

}


/* =========================================================
   PASSWORD SHOW / HIDE
========================================================= */

document
    .querySelectorAll(".password-toggle")
    .forEach(button => {

        button.addEventListener(
            "click",
            function () {

                const targetId =
                    this.dataset.target;

                const input =
                    document.getElementById(targetId);

                const icon =
                    this.querySelector("i");


                if (!input) {
                    return;
                }


                if (input.type === "password") {

                    input.type = "text";

                    icon.classList.remove(
                        "fa-eye"
                    );

                    icon.classList.add(
                        "fa-eye-slash"
                    );

                    this.setAttribute(
                        "aria-label",
                        "Hide password"
                    );

                } else {

                    input.type = "password";

                    icon.classList.remove(
                        "fa-eye-slash"
                    );

                    icon.classList.add(
                        "fa-eye"
                    );

                    this.setAttribute(
                        "aria-label",
                        "Show password"
                    );

                }

            }
        );

    });


/* =========================================================
   CUSTOM LOGIN ROLE DROPDOWN
========================================================= */

const loginRoleDropdown =
    document.getElementById(
        "loginRoleDropdown"
    );

const loginRoleSelected =
    document.getElementById(
        "loginRoleSelected"
    );

const loginRoleText =
    document.getElementById(
        "loginRoleText"
    );

const loginRoleInput =
    document.getElementById(
        "loginRole"
    );


if (
    loginRoleDropdown &&
    loginRoleSelected &&
    loginRoleText &&
    loginRoleInput
) {


    /* =====================================================
       OPEN / CLOSE
    ====================================================== */

    loginRoleSelected.addEventListener(
        "click",
        function (event) {

            event.stopPropagation();

            loginRoleDropdown.classList.toggle(
                "active"
            );

            /* Close signup dropdown */

            if (signupRoleDropdown) {

                signupRoleDropdown.classList.remove(
                    "active"
                );

            }

        }
    );


    /* =====================================================
       LOGIN OPTIONS
    ====================================================== */

    const loginRoleOptions =
        loginRoleDropdown.querySelectorAll(
            ".dropdown-option"
        );


    loginRoleOptions.forEach(option => {

        option.addEventListener(
            "click",
            function (event) {

                event.stopPropagation();


                const value =
                    this.dataset.value;


                let roleName = "";


                /* -----------------------------
                   FIND ROLE NAME
                ----------------------------- */

                const strong =
                    this.querySelector(
                        ".dropdown-option-content strong"
                    );


                if (strong) {

                    roleName =
                        strong.textContent.trim();

                }


                /* Fallback */

                if (!roleName) {

                    roleName =
                        value === "admin"
                            ? "Admin"
                            : "Client";

                }


                /* -----------------------------
                   SET VALUE
                ----------------------------- */

                loginRoleInput.value =
                    value;

                loginRoleText.textContent =
                    roleName;


                /* -----------------------------
                   SELECT ACTIVE OPTION
                ----------------------------- */

                loginRoleOptions.forEach(
                    item => {

                        item.classList.remove(
                            "selected"
                        );

                    }
                );


                this.classList.add(
                    "selected"
                );


                /* -----------------------------
                   CLOSE
                ----------------------------- */

                loginRoleDropdown.classList.remove(
                    "active"
                );

                loginRoleDropdown.classList.add(
                    "selected"
                );

            }
        );

    });

}


/* =========================================================
   CUSTOM SIGNUP ROLE DROPDOWN
========================================================= */

const signupRoleDropdown =
    document.getElementById(
        "signupRoleDropdown"
    );

const signupRoleSelected =
    document.getElementById(
        "signupRoleSelected"
    );

const signupRoleText =
    document.getElementById(
        "signupRoleText"
    );

const signupRoleInput =
    document.getElementById(
        "signupRole"
    );


if (
    signupRoleDropdown &&
    signupRoleSelected &&
    signupRoleText &&
    signupRoleInput
) {


    /* =====================================================
       OPEN / CLOSE
    ====================================================== */

    signupRoleSelected.addEventListener(
        "click",
        function (event) {

            event.stopPropagation();

            signupRoleDropdown.classList.toggle(
                "active"
            );


            /* Close login dropdown */

            if (loginRoleDropdown) {

                loginRoleDropdown.classList.remove(
                    "active"
                );

            }

        }
    );


    /* =====================================================
       SIGNUP OPTIONS
    ====================================================== */

    const signupRoleOptions =
        signupRoleDropdown.querySelectorAll(
            ".dropdown-option"
        );


    signupRoleOptions.forEach(option => {

        option.addEventListener(
            "click",
            function (event) {

                event.stopPropagation();


                const value =
                    this.dataset.value;


                let roleName = "";


                /* =================================================
                   GET TEXT
                ================================================= */

                const spans =
                    this.querySelectorAll(
                        "span"
                    );


                spans.forEach(span => {

                    const text =
                        span.textContent.trim();


                    if (
                        text === "Client" ||
                        text === "Admin"
                    ) {

                        roleName =
                            text;

                    }

                });


                /* Fallback */

                if (!roleName) {

                    roleName =
                        value === "admin"
                            ? "Admin"
                            : "Client";

                }


                /* =================================================
                   SET VALUE
                ================================================= */

                signupRoleInput.value =
                    value;

                signupRoleText.textContent =
                    roleName;


                /* =================================================
                   SELECT OPTION
                ================================================= */

                signupRoleOptions.forEach(
                    item => {

                        item.classList.remove(
                            "selected"
                        );

                    }
                );


                this.classList.add(
                    "selected"
                );


                /* =================================================
                   CLOSE
                ================================================= */

                signupRoleDropdown.classList.remove(
                    "active"
                );

                signupRoleDropdown.classList.add(
                    "selected"
                );

            }
        );

    });

}


/* =========================================================
   CLOSE DROPDOWNS OUTSIDE CLICK
========================================================= */

document.addEventListener(
    "click",
    function () {

        if (loginRoleDropdown) {

            loginRoleDropdown.classList.remove(
                "active"
            );

        }


        if (signupRoleDropdown) {

            signupRoleDropdown.classList.remove(
                "active"
            );

        }

    }
);


/* =========================================================
   SET LOGIN ROLE PROGRAMMATICALLY
========================================================= */

function setLoginRole(role) {

    if (
        !loginRoleInput ||
        !loginRoleText
    ) {
        return;
    }


    loginRoleInput.value =
        role;


    const roleName =
        role === "admin"
            ? "Admin"
            : "Client";


    loginRoleText.textContent =
        roleName;


    if (loginRoleDropdown) {

        loginRoleDropdown.classList.add(
            "selected"
        );


        const options =
            loginRoleDropdown.querySelectorAll(
                ".dropdown-option"
            );


        options.forEach(option => {

            option.classList.remove(
                "selected"
            );


            if (
                option.dataset.value ===
                role
            ) {

                option.classList.add(
                    "selected"
                );

            }

        });

    }

}


/* =========================================================
   SET SIGNUP ROLE
========================================================= */

function setSignupRole(role) {

    if (
        !signupRoleInput ||
        !signupRoleText
    ) {
        return;
    }


    signupRoleInput.value =
        role;


    const roleName =
        role === "admin"
            ? "Admin"
            : "Client";


    signupRoleText.textContent =
        roleName;


    if (signupRoleDropdown) {

        signupRoleDropdown.classList.add(
            "selected"
        );


        const options =
            signupRoleDropdown.querySelectorAll(
                ".dropdown-option"
            );


        options.forEach(option => {

            option.classList.remove(
                "selected"
            );


            if (
                option.dataset.value ===
                role
            ) {

                option.classList.add(
                    "selected"
                );

            }

        });

    }

}


/* =========================================================
   SIGNUP FORM
========================================================= */

if (signupForm) {

    signupForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            /* =================================================
               GET VALUES
            ================================================= */

            const role =
                document.getElementById(
                    "signupRole"
                ).value.trim();


            const name =
                document.getElementById(
                    "signupName"
                ).value.trim();


            const email =
                document.getElementById(
                    "signupEmail"
                ).value.trim();


            const password =
                document.getElementById(
                    "signupPassword"
                ).value;


            const confirmPassword =
                document.getElementById(
                    "confirmPassword"
                ).value;


            const terms =
                document.getElementById(
                    "terms"
                ).checked;


            /* =================================================
               EMPTY ROLE
            ================================================= */

            if (!role) {

                showMessage(
                    "Please select your account role.",
                    "error"
                );

                return;

            }


            /* =================================================
               EMPTY NAME
            ================================================= */

            if (!name) {

                showMessage(
                    "Please enter your full name.",
                    "error"
                );

                return;

            }


            /* =================================================
               NAME FORMAT
            ================================================= */

            if (!isValidName(name)) {

                showMessage(
                    "Name should contain alphabets and spaces only.",
                    "error"
                );

                return;

            }


            /* =================================================
               EMPTY EMAIL
            ================================================= */

            if (!email) {

                showMessage(
                    "Please enter your email address.",
                    "error"
                );

                return;

            }


            /* =================================================
               EMAIL FORMAT
            ================================================= */

            if (!isValidEmail(email)) {

                showMessage(
                    "Please enter a valid email address.",
                    "error"
                );

                return;

            }


            /* =================================================
               EMPTY PASSWORD
            ================================================= */

            if (!password) {

                showMessage(
                    "Please enter a password.",
                    "error"
                );

                return;

            }


            /* =================================================
               PASSWORD LENGTH
            ================================================= */

            if (password.length < 6) {

                showMessage(
                    "Password must contain at least 6 characters.",
                    "error"
                );

                return;

            }


            /* =================================================
               CONFIRM PASSWORD
            ================================================= */

            if (!confirmPassword) {

                showMessage(
                    "Please confirm your password.",
                    "error"
                );

                return;

            }


            if (
                password !==
                confirmPassword
            ) {

                showMessage(
                    "Passwords do not match.",
                    "error"
                );

                return;

            }


            /* =================================================
               TERMS
            ================================================= */

            if (!terms) {

                showMessage(
                    "Please accept the Terms & Conditions and Privacy Policy.",
                    "error"
                );

                return;

            }


            /* =================================================
               CHECK EXISTING ACCOUNT
            ================================================= */

            const storedAccount =
                localStorage.getItem(
                    "stacklyAccount"
                );


            if (storedAccount) {

                try {

                    const account =
                        JSON.parse(
                            storedAccount
                        );


                    if (
                        account.email &&
                        account.email.toLowerCase() ===
                        email.toLowerCase()
                    ) {

                        showMessage(
                            "An account with this email already exists. Please login.",
                            "error"
                        );

                        return;

                    }

                } catch (error) {

                    console.log(
                        "Old account data cleared."
                    );

                    localStorage.removeItem(
                        "stacklyAccount"
                    );

                }

            }


            /* =================================================
               CREATE ACCOUNT
            ================================================= */

            const account = {

                name: name,

                email: email,

                password: password,

                role: role

            };


            /* =================================================
               STORE ACCOUNT
            ================================================= */

            localStorage.setItem(
                "stacklyAccount",
                JSON.stringify(account)
            );


            /*
               Store email
            */

            localStorage.setItem(
                "stacklyUserEmail",
                email
            );


            /*
               Store role
            */

            localStorage.setItem(
                "stacklyUserRole",
                role
            );


            /* =================================================
               SUCCESS MESSAGE
            ================================================= */

            showMessage(
                "Account created successfully! Moving to login...",
                "success"
            );


            /* =================================================
               MOVE TO LOGIN
            ================================================= */

            setTimeout(
                function () {

                    /* Switch to login */

                    showLogin();


                    /* Fill email */

                    const loginEmail =
                        document.getElementById(
                            "loginEmail"
                        );


                    if (loginEmail) {

                        loginEmail.value =
                            email;

                    }


                    /* Set role */

                    setLoginRole(
                        role
                    );


                    /* Clear signup form */

                    document.getElementById(
                        "signupName"
                    ).value = "";


                    document.getElementById(
                        "signupEmail"
                    ).value = "";


                    document.getElementById(
                        "signupPassword"
                    ).value = "";


                    document.getElementById(
                        "confirmPassword"
                    ).value = "";


                    document.getElementById(
                        "terms"
                    ).checked = false;


                    /* Clear signup role */

                    signupRoleInput.value = "";

                    signupRoleText.textContent =
                        "Select Role";


                    signupRoleDropdown.classList.remove(
                        "selected"
                    );


                    signupRoleDropdown
                        .querySelectorAll(
                            ".dropdown-option"
                        )
                        .forEach(option => {

                            option.classList.remove(
                                "selected"
                            );

                        });

                },
                1200
            );

        }
    );

}


/* =========================================================
   LOGIN FORM
   FORMAT VALIDATION → DIRECT REDIRECT
========================================================= */

if (loginForm) {

    loginForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            /* =================================================
               GET VALUES
            ================================================= */

            const role =
                document.getElementById(
                    "loginRole"
                ).value.trim();


            const email =
                document.getElementById(
                    "loginEmail"
                ).value.trim();


            const password =
                document.getElementById(
                    "loginPassword"
                ).value;


            const remember =
                document.getElementById(
                    "rememberMe"
                ).checked;


            /* =================================================
               ROLE VALIDATION
            ================================================= */

            if (!role) {

                showMessage(
                    "Please select your role.",
                    "error"
                );

                return;

            }


            /* =================================================
               EMAIL EMPTY
            ================================================= */

            if (!email) {

                showMessage(
                    "Please enter your email address.",
                    "error"
                );

                return;

            }


            /* =================================================
               EMAIL FORMAT
            ================================================= */

            if (!isValidEmail(email)) {

                showMessage(
                    "Please enter a valid email address.",
                    "error"
                );

                return;

            }


            /* =================================================
               PASSWORD EMPTY
            ================================================= */

            if (!password) {

                showMessage(
                    "Please enter your password.",
                    "error"
                );

                return;

            }


            /* =================================================
               PASSWORD LENGTH
            ================================================= */

            if (password.length < 6) {

                showMessage(
                    "Password must contain at least 6 characters.",
                    "error"
                );

                return;

            }


            /* =================================================
               SAVE EMAIL
            ================================================= */

            localStorage.setItem(
                "stacklyUserEmail",
                email
            );


            /* =================================================
               SAVE ROLE
            ================================================= */

            localStorage.setItem(
                "stacklyUserRole",
                role
            );


            /* =================================================
               REMEMBER ME
            ================================================= */

            if (remember) {

                localStorage.setItem(
                    "stacklyRemember",
                    "true"
                );

            } else {

                localStorage.removeItem(
                    "stacklyRemember"
                );

            }


            /* =================================================
               SAVE LOGIN STATUS
            ================================================= */

            localStorage.setItem(
                "stacklyLoggedIn",
                "true"
            );


            /* =================================================
               SUCCESS MESSAGE
            ================================================= */

            showMessage(
                "Login successful! Redirecting...",
                "success"
            );


            /* =================================================
               ROLE BASED REDIRECT
            ================================================= */

            setTimeout(
                function () {

                    if (
                        role ===
                        "admin"
                    ) {

                        window.location.href =
                            "admin.html";

                    }

                    else if (
                        role ===
                        "client"
                    ) {

                        window.location.href =
                            "client.html";

                    }

                },
                700
            );

        }
    );

}


/* =========================================================
   REMEMBER ME
========================================================= */

window.addEventListener(
    "DOMContentLoaded",
    function () {

        const remember =
            localStorage.getItem(
                "stacklyRemember"
            );


        const savedEmail =
            localStorage.getItem(
                "stacklyUserEmail"
            );


        const savedRole =
            localStorage.getItem(
                "stacklyUserRole"
            );


        /* =================================================
           RESTORE EMAIL
        ================================================= */

        if (
            remember === "true" &&
            savedEmail
        ) {

            const loginEmail =
                document.getElementById(
                    "loginEmail"
                );


            const rememberCheckbox =
                document.getElementById(
                    "rememberMe"
                );


            if (loginEmail) {

                loginEmail.value =
                    savedEmail;

            }


            if (rememberCheckbox) {

                rememberCheckbox.checked =
                    true;

            }


            /* =================================================
               RESTORE ROLE
            ================================================= */

            if (
                savedRole === "admin" ||
                savedRole === "client"
            ) {

                setLoginRole(
                    savedRole
                );

            }

        }

    }
);


/* =========================================================
   CLEAR MESSAGE WHEN USER TYPES
========================================================= */

document
    .querySelectorAll(
        ".form-control"
    )
    .forEach(input => {

        input.addEventListener(
            "input",
            function () {

                clearMessage();

            }
        );

    });


/* =========================================================
   NAME FIELD
   REMOVE NUMBERS / SPECIAL CHARACTERS
========================================================= */

const signupName =
    document.getElementById(
        "signupName"
    );


if (signupName) {

    signupName.addEventListener(
        "input",
        function () {

            this.value =
                this.value.replace(
                    /[^A-Za-z\s]/g,
                    ""
                );

        }
    );


    /* =====================================================
       REMOVE EXTRA SPACES
    ====================================================== */

    signupName.addEventListener(
        "blur",
        function () {

            this.value =
                this.value
                    .replace(
                        /\s+/g,
                        " "
                    )
                    .trim();

        }
    );

}


/* =========================================================
   ESC KEY CLOSE DROPDOWNS
========================================================= */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key ===
            "Escape"
        ) {

            if (loginRoleDropdown) {

                loginRoleDropdown.classList.remove(
                    "active"
                );

            }


            if (signupRoleDropdown) {

                signupRoleDropdown.classList.remove(
                    "active"
                );

            }

        }

    }
);