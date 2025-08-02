<?php
if (isset($_SERVER['HTTP_ORIGIN'])) {
    header("Access-Control-Allow-Origin: {$_SERVER['HTTP_ORIGIN']}");

    header('Access-Control-Allow-Credentials: true');

    header('Access-Control-Max-Age: 86400');
}
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    if (isset($_SERVER['HTTP_ACCESS_CONTROL_REQUEST_METHOD'])) {
        header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
    }

    if (isset($_SERVER['HTTP_ACCESS_CONTROL_REQUEST_HEADERS'])) {
        header("Access-Control-Allow-Headers: {$_SERVER['HTTP_ACCESS_CONTROL_REQUEST_HEADERS']}");
    }

    exit(0);
}
if (isset($_POST['idcolis'])) {
	$apiUrl = 'https://boaz.intrans.io/api/partner/parcels/'.$_POST['idcolis'].'/tracking';

	$username = 'slmi';
	$password = 'J"Y4H1w05UZ#_';

	$authHeader = base64_encode("$username:$password");

	$ch = curl_init();
	curl_setopt($ch, CURLOPT_URL, $apiUrl);
	curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
	curl_setopt($ch, CURLOPT_HTTPHEADER, array(
	    'Authorization: Basic ' . $authHeader,
	));

	$response = curl_exec($ch);

	if ($response === false) {
	    $error = curl_error($ch);
	    echo json_encode(["status"=> false, "message"=> "Erreur serveur"]);
	} else {
		echo json_encode(["status"=> true, "data"=> $response]);

	}
	curl_close($ch);
} else {
	echo json_encode(["status"=> false, "message"=> "Invalide input"]);
}
