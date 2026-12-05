import {formatTime, safeUrl, WeddingData} from "../utils/weddingData";
import {createIcon} from "../utils/icons";
import {createElement} from "../utils/utils";

function renderDetails(data: WeddingData): void {
    const container = document.querySelector(".details-grid");

    if (!container) return;

    container.replaceChildren();

    // When
    const when = createElement("article", "detail-card");
    when.append(
        createIcon('calendar'),
        createElement("h3", "", "When"),
        createElement("p", "", data.date.full),
        createElement("p", "", formatTime(data.schedule[0].time) + " onwards")
    );

    // Where
    const where = createElement("article", "detail-card");
    where.append(
        createIcon('location'),
        createElement("h3", "", "Where")
    );

    const venueLink = createElement("a", "venue-address");

    venueLink.href = data.venue.mapUrl;

    venueLink.target = "_blank";
    venueLink.rel = "noopener noreferrer";

    venueLink.append(
        createElement("p", "", data.venue.name),
        createElement("p", "", data.venue.address),
        createElement("p", "", data.venue.city)
    );

    where.append(venueLink);

    // Dress code
    const dressCode = createElement("article", "detail-card");
    dressCode.append(
        createIcon('dress'),
        createElement("h3", "", "Dress Code"),
        createElement("p", "", data.dressCode)
    );

    container.append(when, where, dressCode);
}

function renderSchedule(data: WeddingData): void {
    const container = document.querySelector(".timeline");

    if (!container) return;

    container.replaceChildren();

    data.schedule.forEach(event => {
        const item = createElement("div", "timeline-item");

        const time = createElement(
            "span",
            "timeline-time",
            formatTime(event.time)
        );

        const content = createElement("div");

        content.append(
            createElement("h3", "", event.title),
            createElement("p", "", event.description)
        );

        item.append(time, content);
        container.append(item);
    });
}

function renderMenu(data: WeddingData): void {
    const container = document.querySelector(".menu-grid");

    if (!container) return;

    container.replaceChildren();

    data.menu.forEach(category => {
        const categoryCard = createElement("div", "menu-card");

        const title = createElement("h3", "", category.category);
        categoryCard.append(title);

        category.items.forEach(item => {
            const itemName = createElement("h4", "", item.name);
            categoryCard.append(itemName);

            if (item.description?.trim()) {
                const description = createElement(
                    "p",
                    "menu-description",
                    item.description
                );

                categoryCard.append(description);
            }
        });

        container.append(categoryCard);
    });
}

function renderRegistry(data: WeddingData): void {
    const container = document.querySelector(".registry-links");

    if (!container) return;

    container.replaceChildren();

    const registry = createElement("a", "button button-dark", "VIEW OUR REGISTRY");
    registry.href = safeUrl(data.registry);
    registry.target = "_blank";
    registry.rel = "noopener noreferrer";

    const honeymoon = createElement("a", "button button-outline", "HONEYMOON FUND");
    honeymoon.href = safeUrl(data.honeymoonFund);
    honeymoon.target = "_blank";
    honeymoon.rel = "noopener noreferrer";

    container.append(registry, honeymoon);
}

export function renderSections(data: WeddingData): void {
    renderDetails(data);
    renderSchedule(data);
    renderMenu(data);
    renderRegistry(data);
}