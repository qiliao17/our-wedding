
import "../styles/main.css";
import "../styles/faq.css";
import {safeUrl, WeddingData} from "../utils/weddingData";
import {createElement} from "./weddingDetails";
import {FaqItem} from "../config";

function renderFAQItem(faq: FaqItem): HTMLDetailsElement {
    const item = createElement("details", "faq-item");

    const question = createElement("summary", "", faq.question);
    const answer = createElement("p", "", faq.answer);

    item.append(question, answer);

    // Optional image
    if (faq.imageUrl) {
        const image = createElement("img", "faq-image") as HTMLImageElement;
        image.src = faq.imageUrl;
        image.alt = faq.question;

        item.append(image);
    }

    // Optional link
    if (faq.linkText && faq.linkUrl) {
        const link = createElement("a", "faq-link", faq.linkText) as HTMLAnchorElement;
        link.href = safeUrl(faq.linkUrl);
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        item.append(link);
    }

    return item;
}
export function renderFAQs(data: WeddingData): void {
    const container = document.querySelector(".faq-list");

    if (!container) return;

    container.replaceChildren();

    data.faqs.forEach(faq => {
        container.append(renderFAQItem(faq));
    });
}