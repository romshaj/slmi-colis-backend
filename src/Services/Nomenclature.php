<?php

namespace App\Services;


class Nomenclature
{
    private $nomenclaturelist;
    
    public function __construct()
    {
        $this->nomenclaturelist = [
            "TNR" => ["nomination"=> "Antananarivo", "localisation"=> ["lat"=>-18.892674, "lng"=>47.5265874 ]], 
            "DZA" => ["nomination"=> "Antsiranana", "localisation"=> ["lat"=>-12.2910486, "lng"=> 49.2859389]], 
            "WFI" => ["nomination"=> "Fianarantsoa", "localisation"=> ["lat"=>-21.4482703, "lng"=> 47.0873802]], 
            "MJN" =>  ["nomination"=> "Mahajanga", "localisation"=> ["lat"=>-15.7218638, "lng"=> 46.322505]], 
            "TMM" => ["nomination"=> "Toamasina", "localisation"=> ["lat"=>-18.1498234, "lng"=> 49.404447]], 
            "TLE" => ["nomination"=> "Toliara", "localisation"=> ["lat"=>-23.3474474, "lng"=> 43.6687757]], 
            "DIE" => ["nomination"=> "Antsiranana", "localisation"=> ["lat"=>-12.2910486, "lng"=> 49.2859389]], 
            "ATJ" => ["nomination"=> "Antsirabe", "localisation"=> ["lat"=>-19.8650625, "lng"=> 47.0332404]], 
        ];
    }
    function getcordonner(string $info) : array {
        if (array_key_exists($info, $this->nomenclaturelist)) {
            return $this->nomenclaturelist[$info];
        } else {
            return [];
        }
    }
    public function getduree($depart, $arriver)
    {
        if ($depart == "TNR" && $arriver == "ATJ" OR $arriver == "TNR" && $depart == "ATJ") {
            return "+ 6 hours";
        } else if ($depart == "TNR" && $arriver == "DZA" OR $arriver == "TNR" && $depart == "DZA") {
            return "+ 47 hours";
        } else if ($depart == "TNR" && $arriver == "DIE" OR $arriver == "TNR" && $depart == "DIE") {
            return "+ 47 hours";
        } else if ($depart == "TNR" && $arriver == "WFI" OR $arriver == "TNR" && $depart == "WFI") {
            return "+ 13 hours";
        } else if ($depart == "TNR" && $arriver == "MJN" OR $arriver == "TNR" && $depart == "MJN") {
            return "+ 14 hours";
        } else if ($depart == "TNR" && $arriver == "TMM" OR $arriver == "TNR" && $depart == "TMM") {
            return "+ 12 hours";
        } else if ($depart == "TNR" && $arriver == "TLE" OR $arriver == "TNR" && $depart == "TLE") {
            return "+ 25 hours";
        } else {
            return "+1 day";
        }
    }
}