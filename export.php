<?php
$apiUrl = 'https://gsh4.net/id29/api/api.php?api=user&key=D1A16DFDFD7D236C6902BC1D1983CB4A&cmd=USER_GET_OBJECTS';

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $apiUrl);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
print_r($response);
curl_close($ch);