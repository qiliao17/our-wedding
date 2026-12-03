import {WeddingConfig} from "../config";

const WEDDING_TIMEZONE = "America/Los_Angeles";

const dateOptions = {
    timeZone: WEDDING_TIMEZONE,
};

export interface WeddingData extends WeddingConfig {
    couple: WeddingConfig["couple"] & {
        initials: string;
        fullNames: string;
    };

    date: {
        full: string;
        long: string;
        short: string;
        year: number;
    };

    rsvp: WeddingConfig["rsvp"] & {
        long: string;
    };
}

export function formatTime(time: string): string {
    const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(time);

    if (!match) {
        console.error("Invalid time format:", time);
        return time;
    }

    const [, hours, minutes] = match;

    const date = new Date(
        Date.UTC(2027, 0, 1, Number(hours), Number(minutes))
    );

    return new Intl.DateTimeFormat("en-US", {
        timeZone: "UTC",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
    }).format(date);
}


export function convertWeddingDataFrom(config: WeddingConfig) : WeddingData {
    const {couple, wedding, rsvp} = config;
    const weddingDate = new Date(wedding.date);
    const rsvpDate = new Date(rsvp.deadline);

    return {
        ...config,

        couple: {
            ...couple,

            // Initials
            initials: `${couple.name1[0]} & ${couple.name2[0]}`,

            // Full names
            fullNames: `${couple.name1} & ${couple.name2}`,
        },

        date: {
            // Saturday, September 18, 2027
            full: weddingDate.toLocaleDateString("en-US", {
                ...dateOptions,
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
                timeZone: "America/Los_Angeles",
            }),

            // September 18, 2027
            long: weddingDate.toLocaleDateString("en-US", {
                ...dateOptions,
                year: "numeric",
                month: "long",
                day: "numeric",
                timeZone: "America/Los_Angeles",
            }),

            // 18 SEP 2027
            short: weddingDate.toLocaleDateString("en-US", {
                ...dateOptions,
                day: "2-digit",
                month: "short",
                year: "numeric",
                timeZone: "America/Los_Angeles",
            }),

            // 2027
            year: Number(
                new Intl.DateTimeFormat("en-US", {
                    ...dateOptions,
                    year: "numeric",
                }).format(weddingDate)
            ),
        },

        rsvp: {
            ...rsvp,
            // September 18, 2027
            long: rsvpDate.toLocaleDateString("en-US", {
                ...dateOptions,
                year: "numeric",
                month: "long",
                day: "numeric",
                timeZone: "America/Los_Angeles",
            }),

        },
    };
};

export const safeUrl = (value: string): string => {
    const url = new URL(value);
    if (url.protocol !== "https:") throw new Error("Invalid URL");
    return url.href;
};