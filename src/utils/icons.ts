
type WeddingIcon = "calendar" | "location" | "dress";

const icons: Record<WeddingIcon, string> = {
    calendar: `
<svg  xmlns="http://www.w3.org/2000/svg" width="24" height="24"  
fill="currentColor" viewBox="0 0 24 24" >
<!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
<path d="M19 4h-2V2h-2v2H9V2H7v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2M5 20V8h14V6v14z"></path><path d="m12.22 11.14-.22.22-.22-.22c-.86-.86-2.23-.86-3.1 0-.86.86-.86 2.21 0 3.07L12 17.5l3.32-3.29c.86-.86.86-2.21 0-3.07-.87-.86-2.23-.86-3.1 0"></path>
</svg>
    `,

    location: `
<svg  xmlns="http://www.w3.org/2000/svg" width="24" height="24"  
fill="currentColor" viewBox="0 0 24 24" >
<!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
<path d="M16 10c0-2.21-1.79-4-4-4s-4 1.79-4 4 1.79 4 4 4 4-1.79 4-4m-6 0c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2-2-.9-2-2"></path><path d="M11.42 21.81c.17.12.38.19.58.19s.41-.06.58-.19c.3-.22 7.45-5.37 7.42-11.82 0-4.41-3.59-8-8-8s-8 3.59-8 8c-.03 6.44 7.12 11.6 7.42 11.82M12 4c3.31 0 6 2.69 6 6 .02 4.44-4.39 8.43-6 9.74-1.61-1.31-6.02-5.29-6-9.74 0-3.31 2.69-6 6-6"></path>
</svg>
    `,

    dress: `
<svg  xmlns="http://www.w3.org/2000/svg" width="24" height="24"  
fill="currentColor" viewBox="0 0 24 24" >
<!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
<path d="m18.03 9.98.95-4.29c.26-1.19-.18-2.37-1.16-3.09s-2.24-.79-3.29-.19L12 3.86 9.47 2.41c-1.05-.6-2.32-.53-3.29.19S4.76 4.5 5.02 5.69l.95 4.29-2.94 10.76c-.08.3-.02.62.17.87s.48.39.79.39h16a1 1 0 0 0 .79-.39c.19-.25.25-.57.17-.87L18.01 9.98ZM7.36 4.2c.13-.09.58-.37 1.12-.06l3.03 1.73c.31.18.68.18.99 0l3.03-1.73c.54-.31.99-.03 1.12.07.13.09.53.44.39 1.05l-.83 3.75H7.8l-.83-3.75c-.13-.6.27-.96.39-1.05ZM15 20v-6h-2v6h-2v-6H9v6H5.31l2.45-9h8.47l2.45 9h-3.69Z"></path>
</svg>
    `
};

export function createIcon(name: WeddingIcon): HTMLElement {
    const wrapper = document.createElement("div");
    wrapper.className = "detail-icon";
    wrapper.innerHTML = icons[name];

    return wrapper;
}
