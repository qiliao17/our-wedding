export type ApiRequest =
    | {
    action: string;
    password: string;
}
    | {
    action: string;
    token: string;
};

const AUTH_DATA_URL = "https://script.google.com/macros/s/AKfycbzZqY3xa5tr-RG3R0cSWTBhuAw7IholmfXRdRoTvf0A3_OP5sZIko2jFy3rJbeFfDuwog/exec"

export async function apiRequest(data: ApiRequest) {
    const response = await fetch(AUTH_DATA_URL, {
        method: "POST",
        headers: {
            "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        throw new Error(`API request failed: ${response.status}`);
    }

    return await response.json();
}