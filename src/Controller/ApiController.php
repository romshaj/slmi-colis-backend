<?php

namespace App\Controller;

use App\Repository\ObjectsRepository;
use App\Services\ApiRequest;
use App\Services\Nomenclature;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;

class ApiController extends AbstractController
{
    public function __construct()
    {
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
    }
    #[Route('/api/findcolis', name: 'app_api_findcolis')]
    public function index(ApiRequest $apiRequest, Request $request): JsonResponse
    {
        $result = $apiRequest->getidcolisinformation($request->request->get("idcolis"));
        return $this->json($result);
    }

    #[Route('/api/findvoiture', name: 'app_api_findvoiture')]
    public function findvoiture(Request $request, Nomenclature $nomenclature, ObjectsRepository $objectsRepository, ApiRequest $apiRequest): JsonResponse
    {
        $result = $request->request->get("data");
        $result = json_decode($result);
        $departlieux = $result->Trip->departure_station_id;
        $arriverlieux = $result->Trip->arrival_station_id;
        $dure = $nomenclature->getduree($departlieux, $arriverlieux);
        $departcoordonne = $nomenclature->getcordonner($departlieux);
        $arivalcoord = $nomenclature->getcordonner($arriverlieux);
        $data = $objectsRepository->findBy(["plate_number"=> strtolower(str_replace(" ", "",$result->Trip->Vehicle->license_plate))]);
        if (count($data)>0) {
            $dateformatforapi = $result->Trip->departure;
            $trajet = $apiRequest->getTrajetObject($data[0]->getImei(), $dateformatforapi, $dure);
        } else {
            $trajet = [];
        }
        return $this->json([
            "departcoordonne"=>$departcoordonne,
            "arivalcoord"=> $arivalcoord,
            "data"=>$data,
            "trajet" =>$trajet
        ]);
    }
}
