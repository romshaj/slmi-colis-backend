import * as React from 'react'
import { Box, Card, CardContent, Typography, AppBar, Toolbar } from "@mui/material";
import icon from "../../../assets/images/bglogo.jpg"
import { NavLink } from 'react-router-dom';
import "../../../assets/css/custom.css"

export default function HomeScreen() {

    return (
        <Box
            display={'flex'}
            flexDirection="column"
            justifyContent="center"
            alignItems="center"
            height={'88vh'}
            sx={{
                backgroundImage: `url(${icon})`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "bottom"
            }}
        >
            <AppBar position="fixed" color="transparent">
                <Toolbar>
                    <Typography variant="h6" component="div">
                        ID : ZFBMWROX03
                    </Typography>
                </Toolbar>
            </AppBar>

            <Typography variant="h4" align="center" gutterBottom>
                Offres de Suivi de Colis Disponibles
            </Typography>

            <Box
                sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}
            >
                <NavLink to={"/pack1"}>
                    <Card sx={{ maxWidth: 345, marginLeft: "15px", backgroundColor: "rgba(255,255,255,.5)", height: "200px" }}>
                        <CardContent>
                            <Typography gutterBottom variant="h5" component="div">
                            Suivi Classique
                            </Typography>
                            <Typography variant="body2" >
                                Découvrez notre offre de suivi classique et restez informé en temps réel de l'emplacement de vos colis, où que vous soyez. Avec notre service, la tranquillité d'esprit est à portée de main, car vous pouvez suivre vos envois avec précision à chaque étape de leur voyage.
                            </Typography>
                        </CardContent>
                    </Card>
                </NavLink>
                <NavLink to={"/pack2"}>
                    <Card sx={{ maxWidth: 345, marginLeft: "15px", backgroundColor: "rgba(255,255,255,.5)", height: "200px" }}>
                        <CardContent>
                            <Typography gutterBottom variant="h5" component="div">
                            Suivi Intermédiaire
                            </Typography>
                            <Typography variant="body2" >
                                Découvrez notre offre de suivi intermédiaire, conçue pour vous offrir une expérience de suivi encore plus enrichissante. En plus de suivre vos colis en temps réel, recevez des notifications instantanées dès que votre colis quitte notre entrepôt, directement sur votre messagerie préférée : que ce soit par Messenger, SMS ou WhatsApp. Restez connecté à chaque étape du processus d'expédition, pour une tranquillité d'esprit absolue.
                            </Typography>
                        </CardContent>
                    </Card>
                </NavLink>
                <NavLink to={"/pack3"}>
                    <Card sx={{ maxWidth: 345, marginLeft: "15px", backgroundColor: "rgba(255,255,255,.5)", height: "200px" }}>
                        <CardContent>
                            <Typography gutterBottom variant="h5" component="div">
                            Suivi avancé
                            </Typography>
                            <Typography variant="body2" >
                                Découvrez notre offre de suivi avancée, conçue pour une gestion logistique complète et transparente. Non seulement vous recevrez des notifications dès le départ de votre colis, vous permettant de suivre son trajet en temps réel, mais l'expéditeur sera également informé dès que le colis sera réceptionné. Avec cette offre, la communication est fluide à chaque étape, offrant à la fois au destinataire et à l'expéditeur une tranquillité d'esprit totale quant au bon déroulement de la livraison.
                            </Typography>
                        </CardContent>
                    </Card>
                </NavLink>

            </Box>
        </Box>
    )
}
