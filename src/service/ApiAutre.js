import { base_url } from "./BaseUrl";

export async function postapi(idcolis) {
    const url = `${base_url}/api/findcolis`
    const body = new URLSearchParams();
    body.append("idcolis", idcolis);
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        body: body.toString(),
    });
    if (!response.ok) {
        return {"status": false, "message": "Erreur serveur"}
    }
    return await response.json();
}

export async function getdatacolis(data) {
    const url = `${base_url}/api/findvoiture`
    const body = new URLSearchParams();
    body.append("data", data);
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        body: body.toString(),
    });
    if (!response.ok) {
        return {"status": false, "message": "Erreur serveur"}
    }
    return await response.json();
}