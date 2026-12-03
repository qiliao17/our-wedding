import {convertWeddingDataFrom, WeddingData} from "./utils/weddingData";
import {WeddingConfig} from "./config";

function getValue(path: string, data: WeddingData): unknown {
    return path.split(".").reduce<unknown>(
        (current, key) => {
            if (
                typeof current !== "object" ||
                current === null ||
                !(key in current)
            ) {
                return undefined;
            }

            return (current as Record<string, unknown>)[key];
        },
        data,
    );
}

function resolveValue(path: string, data: WeddingData): string {
    const value = getValue(path, data);

    if (value instanceof Date) {
        return value.toLocaleDateString();
    }

    return String(value ?? "");
}

export function renderConfig(weddingData: WeddingData): void {
    // Text content
    document
        .querySelectorAll<HTMLElement>("[data-config]")
        .forEach((element) => {
            const path = element.dataset.config;
            if (path) {
                element.textContent = resolveValue(path, weddingData);
            }
        });
}