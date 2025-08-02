import { base_url } from './BaseUrl'

export async function postnotification(formdata) {
    const url = `${base_url}/notification.php`;

    const body = new URLSearchParams();
    body.append('genre', formdata.genre);
    body.append('username', formdata.username);
    body.append('numero', formdata.numero);

    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: body.toString(),
    });

    if (!response.ok) {
      throw new Error('erreur backend');
    }
    return await response.json();
}