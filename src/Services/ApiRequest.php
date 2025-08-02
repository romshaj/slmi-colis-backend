<?php

namespace App\Services;

use Symfony\Contracts\HttpClient\HttpClientInterface;

class ApiRequest
{
    private $client;
    
    public function __construct(HttpClientInterface $client)
    {
        $this->client = $client;
    }

    public function getidcolisinformation(string $idcolis): array
    {
        $apiUrl = 'https://boaz.intrans.io/api/partner/parcels/'.$_POST['idcolis'].'/tracking';

        $username = 'slmi';
        $password = 'J"Y4H1w05UZ#_';

        $authHeader = base64_encode("$username:$password");
        $result = ["status"=> false, "message"=> "Erreur serveur"];
        $ch = curl_init();
        curl_setopt($ch, CURLOPT_URL, $apiUrl);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_HTTPHEADER, array(
            'Authorization: Basic ' . $authHeader,
        ));

        $response = curl_exec($ch);

        if ($response === false) {
            $error = curl_error($ch);
            $result = ["status"=> false, "message"=> "Erreur serveur"];
        } else {
            $result = ["status"=> true, "data"=> $response];

        }
        curl_close($ch);
        return $result;
    }
    public function getallobject(): array
    {
        $response = $this->client->request(
            'GET',
            'https://gsh4.net/id29/api/api.php?api=user&key=D1A16DFDFD7D236C6902BC1D1983CB4A&cmd=USER_GET_OBJECTS'
        );
        try {
            $content = $response->getContent();
            $content = $response->toArray();
            return $content;
        } catch (\Throwable $th) {
            return [];
        }
    }
    public function getTrajetObject(string $imei, string $date, string $dure) : array {

        $datefin = date("Y-m-d H:i:s", strtotime($dure, strtotime($date)));
        $response = $this->client->request(
            'GET',
            'https://gsh4.net/id29/api/api.php?api=user&key=D1A16DFDFD7D236C6902BC1D1983CB4A&cmd=OBJECT_GET_ROUTE,'.$imei.','.$date.','.$datefin.',300'
        );
        try {
            $content = $response->getContent();
            $content = $response->toArray();
            return $content;
        } catch (\Throwable $th) {
             return [];
        }
    }
}