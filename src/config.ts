interface TimelineItem {
    time: string;
    title: string;
    description: string;
}

interface PhotoItem {
    title: string;
    subtitle: string;
    imageId: string;
}

export interface FaqItem {
    question: string;
    answer: string;
    linkText?: string;
    linkUrl?: string;
    imageUrl?: string;

}

export interface MenuCategory {
    category: string;
    items: FoodItem[];
}

interface FoodItem {
    name: string;
    description: string;
}

export interface WeddingConfig {
    couple: {
        name1: string;
        name2: string;
    },
    dressCode: string

    wedding: {
        date: string;
    },
    venue: {
        name: string;
        address: string;
        city: string;
        mapUrl: string;
    },

    rsvp: {
        deadline: string;
    },
    schedule: TimelineItem[];
    menu: MenuCategory[];
    registry: string;
    honeymoonFund: string;
    hero: string;
    photos: PhotoItem[]
    photoshare: string;
    faqs: FaqItem[]
};

