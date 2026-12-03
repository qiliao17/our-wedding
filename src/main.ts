
import "./styles/main.css";
import { initCountdown } from "./components/countdown";
import {renderConfig} from "./renderConfig";
import {initLightbox, renderHero, renderPhotoTimeline} from "./components/photos";
import {initHeader} from "./components/header";
import {WeddingConfig} from "./config";
import {convertWeddingDataFrom, safeUrl} from "./utils/weddingData";
import {getElement, renderSections} from "./components/weddingDetails";
import {renderFAQs} from "./components/faq";
import {initRSVP, resetRSVP} from "./components/rsvp";
import {apiRequest} from "./services/api";



document.getElementById("loginForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();

    const password = (
        document.getElementById("passwordInput") as HTMLInputElement
    ).value;

    await login(password);
});

async function login(password: string) {
    const button = document.getElementById("login-button") as HTMLButtonElement;
    const errorElement = getElement("error");

    showLoadingScreen();

    button.disabled = true;
    errorElement.textContent = "";

    try {
        const result = await apiRequest({
            action: "login",
            password
        });

        if (!result.success) {
            errorElement.textContent = result.error || "Incorrect password.";
            showLogin();
            return;
        }

        sessionStorage.setItem("weddingToken", result.token);

        const configResult = await apiRequest({
            action: "getConfig",
            token: result.token
        });

        if (!configResult.success) {
            sessionStorage.removeItem("weddingToken");
            errorElement.textContent = configResult.error || "Unable to load website.";
            showLogin();
            return;
        }

        showWebsite();
        initializeWebsite(configResult.config);

    } catch (error) {
        console.error("Login failed:", error);
        errorElement.textContent = "Something went wrong. Please try again.";
        showLogin();

    } finally {
        button.disabled = false;
        button.textContent = "Enter";
        hideLoadingScreen();
    }
}



document.addEventListener("DOMContentLoaded", async () => {
    showLoadingScreen();

    try {
        const token = sessionStorage.getItem("weddingToken");

        if (!token) {
            showLogin();
            return;
        }

        const result = await apiRequest({
            action: "getConfig",
            token
        });

        if (!result.success) {
            sessionStorage.removeItem("weddingToken");
            showLogin();
            return;
        }

        showWebsite();
        initializeWebsite(result.config);

    } catch (error) {
        console.error("Initialization failed:", error);

        sessionStorage.removeItem("weddingToken");
        showLogin();

    } finally {
        hideLoadingScreen();
    }
});

function showLogin() {
    const login = getElement("login-page");
    const website = getElement("website-page");

    website.style.display = "none";

    login.style.display = "flex";

    requestAnimationFrame(() => {
        login.classList.add("visible");
    });
}

function showWebsite() {
    const login = getElement("login-page");
    const website = getElement("website-page");

    login.classList.remove("visible");
    login.style.display = "none";

    website.style.display = "block";
}

function hideLoadingScreen() {
    const loader = document.getElementById("loading-screen");
    if (!loader) return;

    loader.style.display = "none";
}

function showLoadingScreen() {
    const loader = document.getElementById("loading-screen");

    if (!loader) return;

    loader.style.display = "block";
    loader.style.visibility = "visible";
    loader.style.opacity = "1";
}


function initializeWebsite(config: WeddingConfig){
    const weddingData = convertWeddingDataFrom(config);

    renderConfig(weddingData);
    initHeader();
    initCountdown(config.wedding.date);
    renderSections(weddingData);
    renderEmbedMap(weddingData.venue.mapUrl);
    renderHero(weddingData.hero);
    renderPhotoTimeline(weddingData);
    initLightbox();
    renderFAQs(weddingData);
    navigate();
    initRSVP();
}

function renderEmbedMap(iframeSrc: string): void {
    const container = getElement("map-container");

    const wrapper = document.createElement("div");
    wrapper.className = "map-container";

    const iframe = document.createElement("iframe");

    iframe.src = safeUrl(iframeSrc);
    iframe.loading = "lazy";
    iframe.title = "Wedding venue map";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;

    wrapper.append(iframe);
    container.replaceChildren(wrapper);
}

function navigate() {
    resetRSVP();
    const page = location.hash.slice(1) || "home";

    const validPages = ["home", "rsvp", "faq"];
    const currentPage = validPages.includes(page) ? page : "home";

    const isSubpage = ["rsvp", "faq"].includes(currentPage);

    document.getElementById("homepage-content")!.style.display =
        isSubpage ? "none" : "block";

    document.getElementById("rsvpPage")!.classList.toggle(
        "active", currentPage === "rsvp"
    );

    document.getElementById("faqPage")!.classList.toggle(
        "active", currentPage === "faq"
    );

    // Only scroll to top when entering a separate page
    if (isSubpage) {
        window.scrollTo(0, 0);
    }
}

window.addEventListener('hashchange', navigate);
