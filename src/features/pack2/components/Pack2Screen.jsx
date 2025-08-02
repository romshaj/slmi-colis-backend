import React, { useState,useEffect,useRef } from 'react';
import { MapContainer, Marker, Popup, Tooltip, TileLayer } from 'react-leaflet'
import RoutineMachine from "../../../shared/RoutineMachine";
import 'leaflet/dist/leaflet.css';
import "../../../assets/css/custom.css"
import L from 'leaflet';
import { data, chemin } from '../../../constant/json1';
import customMarkerIconGreen from '../../../assets/images/marker-icon-green.png';
import customMarkerIconRed from '../../../assets/images/marker-icon-red.png';
import customMarkerIconVoiture from '../../../assets/images/pngwing.com.png';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import Stack from '@mui/material/Stack';
import { postnotification } from '../../../service/SendNotification'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

const MySwal = withReactContent(Swal)

export default function Pack2Screen() {
    const [map, setMap] = useState(null);
    const rMachine = useRef();
    const [points, setPoints] = useState([]);
    const pointToUse = points
    useEffect(() => {
        if (rMachine.current) {
            try {
                rMachine.current.setWaypoints(pointToUse);
            } catch (error) {
                console.error("Une erreur est survenue lors de l'appel de rMachine.current.setWaypoints :", error);
            }
        } else {
            console.error("rMachine.current est null. Impossible d'appeler setWaypoints.");
        }
    }, [pointToUse, rMachine]);

    const [center, setCenter] = useState([chemin[0].lat,chemin[0].lng]);
    const customIcon = L.icon({
        iconUrl: customMarkerIconGreen
      });
    const customIconred = L.icon({
        iconUrl: customMarkerIconRed
      });
      const customIconvoiture = L.icon({
        iconUrl: customMarkerIconVoiture
    });
    const sartvoiture = (e) => {
        let lasti = 0;
        const intervalId = setInterval(function () {
            if (lasti < chemin.length) {
                const element = chemin[lasti];
                pointToUse.push([element.lat, element.lng]);
                setPoints([...points, L.latLng(element.lat, element.lng)]);
                setCenter([element.lat, element.lng]);
                if (map) {
                    try {
                        map.setView([element.lat, element.lng]);
                    } catch (error) {
                        console.error("Une erreur est survenue lors de la mise à jour de la vue de la carte :", error);
                    }
                }
                lasti++;
            }
            if ((lasti) === 1) {
                postnotification({ genre: "depart", username: data.Recipient.first + " " + data.Recipient.last, numero: data.Recipient.phone })
                MySwal.fire({
                    position: "top-end",
                    icon: "success",
                    title: "Votre colis est en route",
                    showConfirmButton: false,
                    timer: 1500
                });
            }
        }, 3000);
    };
    return (
        <>
            
        <MapContainer
            id="mapId"
            //center={[-20.1177352,47.0783125]}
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
            <Marker position={[chemin[0].lat,chemin[0].lng]} icon={customIcon}>
                <Popup>
                    Départ: {data.Trip.departure_time}
                </Popup>
                <Tooltip>Point de départ</Tooltip>
            </Marker>
            <Marker position={center} icon={customIconvoiture}>
                <Popup>
                    Driver: {data.Trip.Driver.first} {data.Trip.Driver.last}<br></br>
                    Car: {data.Trip.Vehicle.company}, ID: {data.Trip.Vehicle.license_plate}<br></br>
                    Description: {data.description}<br></br>
                </Popup>
                <Tooltip>Position colis</Tooltip>
            </Marker>
            <Marker position={[chemin[chemin.length - 1].lat,chemin[chemin.length - 1].lng]} icon={customIconred}>
                <Popup>
                    Départ: {data.Trip.departure_time}
                </Popup>
                <Tooltip>Point d'arriver</Tooltip>
            </Marker>
            <RoutineMachine ref={rMachine} waypoints={pointToUse} />
        </MapContainer>
        <Stack direction="row" spacing={2}>
            <Button variant="contained" endIcon={<SendIcon />} onClick={sartvoiture}>
                Start
            </Button>
        </Stack>
        </>
    )
}
