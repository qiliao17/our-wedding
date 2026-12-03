
export function initHeader(): void {
    const headerContainer = document.getElementById("site-header");

    if (!headerContainer) {
        console.error("Missing #site-header container");
        return;
    }

    headerContainer.innerHTML = `
        <header class="header">
            <a href="index.html#home" class="logo">J & Q</a>

            <button
                class="menu-toggle"
                aria-label="Toggle navigation"
                aria-expanded="false"
                aria-controls="navigation"
                type="button"
            >
                <span></span>
                <span></span>
                <span></span>
            </button>

            <nav class="navigation" id="navigation">
                <a href="index.html#home">Home</a>
                <a href="index.html#details">Details</a>
                <a href="index.html#schedule">Schedule</a>
                <a href="index.html#menu">Menu</a>
                <a href="index.html#registry">Registry</a>
                <a href="index.html#photos">Photos</a>
                <a href="index.html#faq">FAQ</a>
                <a href="index.html#rsvp" class="nav-rsvp">RSVP</a>
            </nav>
        </header>
    `;

    const menuToggle =
        headerContainer.querySelector<HTMLButtonElement>(".menu-toggle");

    const navigation =
        headerContainer.querySelector<HTMLElement>(".navigation");

    if (!menuToggle || !navigation) return;

    menuToggle.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("active");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navigation.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    document.addEventListener("keydown", (event: KeyboardEvent) => {
        if (event.key === "Escape" && navigation.classList.contains("active")) {
            navigation.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.focus();
        }
    });

    navigation.setAttribute("aria-label", "Main navigation");
}
