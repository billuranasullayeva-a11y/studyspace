
// ======================================
// STUDYSPACE - PAGE NAVIGATION
// ======================================

const pages = document.querySelectorAll(".page");
const navigationButtons = document.querySelectorAll("[data-page]");

// Open a selected page
function openPage(pageId) {

    const selectedPage = document.getElementById(pageId);

    // Check whether the requested page exists
    if (!selectedPage) {
        console.error("Page not found:", pageId);
        return;
    }

    // Hide all pages
    pages.forEach(page => {
        page.classList.remove("active");
    });

    // Show selected page
    selectedPage.classList.add("active");

    // Move to the top of the page
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Make every navigation button work
navigationButtons.forEach(button => {

    button.addEventListener("click", () => {

        const pageId = button.dataset.page;

        openPage(pageId);

    });

});

// Start on the home page
openPage("home");

const studySidebar = document.getElementById("studySidebar");
const menuOverlay = document.getElementById("menuOverlay");

const menuOpenBtn = document.getElementById("menuOpenBtn");
const menuCloseBtn = document.getElementById("menuCloseBtn");

function openStudyMenu() {
    studySidebar.classList.add("show");
    menuOverlay.classList.add("show");
}

function closeStudyMenu() {
    studySidebar.classList.remove("show");
    menuOverlay.classList.remove("show");
}

menuOpenBtn.addEventListener("click", openStudyMenu);
menuCloseBtn.addEventListener("click", closeStudyMenu);
menuOverlay.addEventListener("click", closeStudyMenu);

// NAVIGATION
document.querySelectorAll(".sidebar-link").forEach(button => {

    button.addEventListener("click", () => {

        const pageName = button.dataset.page;

        if (typeof openPage === "function") {
            openPage(pageName);
        }

        document.querySelectorAll(".sidebar-link").forEach(link => {
            link.classList.toggle(
                "active",
                link.dataset.page === pageName
            );
        });

        closeStudyMenu();
    });

});

// ESCAPE KEY
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeStudyMenu();
    }
});

// ENTER YOUR STUDY ROOM BUTTON

const enterRoomButton = document.querySelector(".enter-button");

if (enterRoomButton) {
    enterRoomButton.addEventListener("click", function () {
        openPage("personal");
    });
}
