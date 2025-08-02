import React, { useState,useEffect,useRef,Fragment } from 'react';
import { MapContainer, Marker, Popup, Tooltip, TileLayer, Polyline } from 'react-leaflet'
import RoutineMachine from "../../../shared/RoutineMachine";
import 'leaflet/dist/leaflet.css';
import "../../../assets/css/custom.css"
import L from 'leaflet';
import { data, chemin } from '../../../constant/json1';
import customMarkerIconGreen from '../../../assets/images/marker-icon-green.png';
import customMarkerIconRed from '../../../assets/images/marker-icon-red.png';
import customMarkerIconVoiture from '../../../assets/images/pngwing.com.png';
import { getdatacolis } from '../../../service/ApiAutre';
import { getCookie } from '../../../service/CoockieService';
import { CircularProgressElement } from '../../../shared'

export default function Pack1Screen() {
    const [map, setMap] = useState(null);
    const [loadigndata, setLoadigndata] = useState(true);
    const coockie = getCookie("colis")
    const [coockiedata, setCoockiedata] = useState(JSON.parse(coockie));
    const rMachine = useRef();
    const [points, setPoints] = useState([]);
    const [datss, setDatss] = useState([]);
    const [pointsdepart, setPointsdepart] = useState({
        localisation: {lat: 0, lng: 0}, nomination: ""
    });
    const redOptions = { color: 'red' }
    const [pointsarriver, setPointsarriver] = useState({
        localisation: {lat: 0, lng: 0}, nomination: ""
    });
    const pointToUse = points;
    const [center, setCenter] = useState([0,0]);
    useEffect(()=>{
        if (rMachine.current) {
            try {
                rMachine.current.setWaypoints(pointToUse);
            } catch (error) {
                console.error("Une erreur est survenue lors de l'appel de rMachine.current.setWaypoints :", error);
            }
        }
    }, [pointToUse, rMachine])
    const [polyline, setPolyline] = useState([])
    useEffect(() => {
        
        const fetchData = async () => {
            const informationcolis = await getdatacolis(coockie);
            var datalist = []
            if (informationcolis.trajet.route != undefined){
                let element = informationcolis.trajet.route[0]
                let index = 0;
                while (index < informationcolis.trajet.route.length) {
                    const element = informationcolis.trajet.route[index];
                    pointToUse.push([parseFloat(element[1]), parseFloat(element[2])]);
                    setPoints([...points, L.latLng(parseFloat(element[1]), parseFloat(element[2]))]);
                    datalist.push([parseFloat(element[1]), parseFloat(element[2])])
                    index = index+10
                }
                element = informationcolis.trajet.route[informationcolis.trajet.route.length-1]
                pointToUse.push([parseFloat(element[1]), parseFloat(element[2])]);
                setPoints([...points, L.latLng(parseFloat(element[1]), parseFloat(element[2]))]);
                datalist.push([parseFloat(element[1]), parseFloat(element[2])])
            }
            console.log(datalist)
            setPolyline([datalist]);
            if (informationcolis.arivalcoord.localisation != undefined) {
                setPointsarriver(informationcolis.arivalcoord)
            }
            if (informationcolis.departcoordonne.localisation != undefined) {
                setPointsdepart(informationcolis.departcoordonne)
            }
            let element = informationcolis.trajet.route[informationcolis.trajet.route.length-1]
            setCenter([parseFloat(element[1]), parseFloat(element[2])]);
            if (map) {
                try {
                    map.setView([parseFloat(element[1]), parseFloat(element[2])]);
                } catch (error) {
                    console.error("Une erreur est survenue lors de la mise à jour de la vue de la carte :", error);
                }
            }
            setLoadigndata(false)
            console.log(informationcolis)
        }
        fetchData();
    }, [coockie, setLoadigndata, setPointsdepart, setPointsarriver, map, setCenter, setDatss]);
    const customIcon = L.icon({
        iconUrl: customMarkerIconGreen
    });
    const customIconred = L.icon({
        iconUrl: customMarkerIconRed
    });
    const customIconvoiture = L.icon({
        iconUrl: customMarkerIconVoiture
    });
    return (
        <Fragment>
            <CircularProgressElement
                open={(loadigndata === true)}
            />
            <MapContainer
                id="mapId"
                center={center}
                zoom={12}
                ref={setMap}
                scrollWheelZoom={true}
                style={{ height: "95vh" }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[pointsdepart.localisation.lat,pointsdepart.localisation.lng]} icon={customIcon}>
                    <Popup>
                        Départ: {coockiedata.Trip.departure}
                    </Popup>
                    <Tooltip>Point de départ</Tooltip>
                </Marker>
                <Polyline pathOptions={redOptions} positions={polyline} />

                <Marker position={center} icon={customIconvoiture}>
                    <Popup>
                        Driver: {coockiedata.Trip.Driver.first} {coockiedata.Trip.Driver.last}<br></br>
                        ID: {coockiedata.Trip.Vehicle.license_plate}<br></br>
                        Description: {coockiedata.description}<br></br>
                    </Popup>
                    <Tooltip>Position colis</Tooltip>
                </Marker>
                <Marker position={[pointsarriver.localisation.lat,pointsarriver.localisation.lng]} icon={customIconred}>
                    <Tooltip>Point d'arriver</Tooltip>
                </Marker>
                {/*<RoutineMachine ref={rMachine} waypoints={pointToUse} />*/}
            </MapContainer>
            {/* <Stack direction="row" spacing={2}>
                <Button variant="contained" endIcon={<SendIcon />} onClick={sartvoiture}>
                    Start
                </Button>
            </Stack> */}
        </Fragment>
    )
}
