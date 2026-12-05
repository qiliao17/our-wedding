import {WeddingData} from "../utils/weddingData";
import {createElement, getElement} from "../utils/utils";



export function initLightbox(): void {
    const photos = document.querySelectorAll<HTMLButtonElement>(
        ".photo-timeline .photo-trigger"
    );
    const lightbox = getElement("lightbox") as HTMLDialogElement;
    const lightboxImage = getElement("lightbox-image") as HTMLImageElement;
    const lightboxCaption = getElement("lightbox-caption");
    const lightboxCounter = getElement("lightbox-counter");

    const closeButton = lightbox.querySelector<HTMLButtonElement>(
        ".lightbox-close"
    );

    const nextButton = lightbox.querySelector<HTMLButtonElement>(
        ".lightbox-next"
    );

    const prevButton = lightbox.querySelector<HTMLButtonElement>(
        ".lightbox-prev"
    );

    if (!closeButton || !nextButton || !prevButton) {
        console.error("Lightbox controls are missing.");
        return;
    }

    if (photos.length === 0) return;

    let currentIndex = 0;
    let previousFocus: HTMLElement | null = null;
    let previousOverflow = "";

    function showPhoto(index: number): void {
        currentIndex = (index + photos.length) % photos.length;

        const image = photos[currentIndex].querySelector("img");

        if (!image) return;

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
        lightboxCaption.textContent = image.alt;

        lightboxCounter.textContent =
            `${currentIndex + 1} / ${photos.length}`;
    }

    function openLightbox(index: number): void {
        if (lightbox.open) return;

        previousFocus = document.activeElement instanceof HTMLElement
            ? document.activeElement
            : null;

        previousOverflow = document.body.style.overflow;

        showPhoto(index);

        lightbox.showModal();

        document.body.style.overflow = "hidden";

        closeButton?.focus();
    }

    function closeLightbox(): void {
        if (!lightbox.open) return;
        lightbox.close();
    }

    function nextPhoto(): void {
        showPhoto(currentIndex + 1);
    }

    function prevPhoto(): void {
        showPhoto(currentIndex - 1);
    }

    // Make timeline images keyboard accessible.
    photos.forEach((photo, index) => {
        const image = photo.querySelector("img");

        if (!image) return;

        photo.setAttribute(
            "aria-label",
            `View photo: ${image.alt || "Wedding photo"}`
        );

        photo.addEventListener("click", () => {
            openLightbox(index);
        });
    });

    closeButton.addEventListener("click", closeLightbox);
    nextButton.addEventListener("click", nextPhoto);
    prevButton.addEventListener("click", prevPhoto);

    // Close when clicking the dialog backdrop.
    lightbox.addEventListener("click", (event: MouseEvent) => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    // Native dialog handles Escape automatically.
    // Arrow keys navigate between photos.
    document.addEventListener("keydown", (event: KeyboardEvent) => {
        if (!lightbox.open) return;

        if (event.key === "ArrowRight") {
            event.preventDefault();
            nextPhoto();
        }

        if (event.key === "ArrowLeft") {
            event.preventDefault();
            prevPhoto();
        }
    });

    // Also restore the page if the dialog is closed
    // through a native dialog interaction.
    lightbox.addEventListener("close", () => {
        // Restore page scrolling
        document.body.style.overflow = previousOverflow;

        // Restore focus to the element that opened the lightbox
        if (previousFocus?.isConnected) {
            previousFocus.focus();
        }

        // Clear stored references
        previousFocus = null;
        previousOverflow = "";
    });
}


function getDriveImageUrl(photoId: string): string {
    return `https://drive.google.com/thumbnail?id=${encodeURIComponent(photoId)}&sz=w1600`;
}

export function renderPhotoTimeline(data: WeddingData): void {
    const container = document.querySelector(".photo-timeline");

    if (!container) return;

    container.replaceChildren();

    data.photos.forEach(photo => {
        const article = createElement("article", "timeline-photo");

        const imageContainer = createElement("div", "timeline-image");
        const imageButton = createElement("button");
        imageButton.type = "button";
        imageButton.className = "photo-trigger";

        const image = createElement("img");
        image.alt = photo.title;
        image.loading = "lazy";
        image.decoding = "async";

        image.addEventListener("error", () => {
            image.remove();

            const fallback = createElement("div", "image-fallback");

            fallback.setAttribute("aria-label", "Image unavailable");
            fallback.setAttribute("role", "img");

            fallback.innerHTML = `
<svg  xmlns="http://www.w3.org/2000/svg" width="24" height="24"  
fill="currentColor" viewBox="0 0 24 24" >
<!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
<path d="M5 21h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2m0-2v-1.59l3-3 1.29 1.29c.39.39 1.02.39 1.41 0l5.29-5.29 3 3V19h-14ZM19 5v5.59L16.71 8.3a.996.996 0 0 0-1.41 0l-5.29 5.29-1.29-1.29a.996.996 0 0 0-1.41 0l-2.29 2.29V5h14Z"></path><path d="M8.5 7a1.5 1.5 0 1 0 0 3 1.5 1.5 0 1 0 0-3"></path>
</svg>
`;

            imageButton.append(fallback);
        }, { once: true });
        image.src = getDriveImageUrl(photo.imageId);

        imageButton.setAttribute(
            "aria-label",
            `View photo: ${photo.title}`
        );

        imageButton.append(image);
        imageContainer.append(imageButton);

        article.append(
            imageContainer,
            createElement("span", "timeline-dot"),
            createElement("p", "timeline-date", photo.subtitle),
            createElement("h3", "", photo.title)
        );

        container.append(article);
    });
}

export function renderHero(photoId: string): void {
    const hero = document.querySelector<HTMLElement>(".hero-image");

    if (!hero) return;

    const imageUrl = getDriveImageUrl(photoId);
    const image = new Image();

    image.onload = () => {
        hero.style.backgroundImage = `url("${imageUrl}")`;
        hero.classList.add("loaded");
    };

    image.onerror = () => {
        console.error("Failed to load hero image");
    };

    image.src = imageUrl;
}


export function initPhotoUpload(link: string)  {
    const button = getElement("photoUploadButton") as HTMLAnchorElement;
    const message = getElement("photoUploadMessage");

        const uploadUrl = new URL(link);

        // Only allow Dropbox upload URLs
        if (
            uploadUrl.protocol !== "https:" ||
            uploadUrl.hostname !== "www.dropbox.com" ||
            !uploadUrl.pathname.startsWith("/request/")
        ) {
            throw new Error("Invalid Dropbox upload URL");
        }

        button.href = uploadUrl.toString();
}