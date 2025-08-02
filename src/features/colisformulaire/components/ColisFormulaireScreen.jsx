import * as React from 'react'
import { Box, Card, CardContent, Typography, AppBar, Toolbar,Alert, Stack, TextField, CircularProgress, Button } from "@mui/material";
import { outlinedInputClasses } from '@mui/material/OutlinedInput';
import icon from "../../../assets/images/bglogo.jpg"
import { createTheme, ThemeProvider, useTheme } from '@mui/material/styles';
import { postapi } from '../../../service/ApiAutre';
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import { useNavigate } from 'react-router-dom'
import { setCookie } from '../../../service/CoockieService';

const MySwal = withReactContent(Swal)

const customTheme = (outerTheme) =>
    createTheme({
      palette: {
        mode: outerTheme.palette.mode,
      },
      components: {
        MuiTextField: {
          styleOverrides: {
            root: {
              '--TextField-brandBorderColor': '#fff',
              '--TextField-brandBorderHoverColor': '#fff',
              '--TextField-brandBorderFocusedColor': '#fff',
              '& label.Mui-focused': {
                color: 'var(--TextField-brandBorderFocusedColor)',
              },
              '& label': {
                color: 'var(--TextField-brandBorderFocusedColor)',
              },
            },
          },
        },
        MuiOutlinedInput: {
          styleOverrides: {
            notchedOutline: {
              borderColor: 'var(--TextField-brandBorderColor)',
            },
            root: {
              [`&:hover .${outlinedInputClasses.notchedOutline}`]: {
                borderColor: 'var(--TextField-brandBorderHoverColor)',
              },
              [`&.Mui-focused .${outlinedInputClasses.notchedOutline}`]: {
                borderColor: 'var(--TextField-brandBorderFocusedColor)',
              },
            },
          },
        },
        MuiFilledInput: {
          styleOverrides: {
            root: {
              '&::before, &::after': {
                borderBottom: '2px solid var(--TextField-brandBorderColor)',
              },
              '&:hover:not(.Mui-disabled, .Mui-error):before': {
                borderBottom: '2px solid var(--TextField-brandBorderHoverColor)',
              },
              '&.Mui-focused:after': {
                borderBottom: '2px solid var(--TextField-brandBorderFocusedColor)',
              },
            },
          },
        },
        MuiInput: {
          styleOverrides: {
            root: {
              '&::before': {
                borderBottom: '2px solid var(--TextField-brandBorderColor)',
              },
              '&:hover:not(.Mui-disabled, .Mui-error):before': {
                borderBottom: '2px solid var(--TextField-brandBorderHoverColor)',
              },
              '&.Mui-focused:after': {
                borderBottom: '2px solid var(--TextField-brandBorderFocusedColor)',
              },
            },
          },
        },
      },
    });
export default function ColisFormulaireScreen() {
    const outerTheme = useTheme();
    const [loading, setLoading] = React.useState(false)
    const [idcolis, setIdcolis] = React.useState(false)
    const navigate = useNavigate()
    const getcolisInformation = (e) =>{
        setLoading(true)
        postapi(idcolis).then((data) => {
          if (data.status) {
              if (data.data == "PACKAGE_NOT_FOUND") {
                  MySwal.fire({
                      position: "top-end",
                      icon: "warning",
                      title: "Cette id colis n'existe pas",
                      showConfirmButton: false,
                      timer: 1500
                  });
              } else {
                setCookie("colis", data.data)
                navigate('/home')
              }
          } else {
              MySwal.fire({
                  position: "top-end",
                  icon: "warning",
                  title: data.message,
                  showConfirmButton: false,
                  timer: 1500
              });
          }
          setLoading(false)
        })
    }
    return (
        <ThemeProvider theme={customTheme(outerTheme)}>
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
                            Bienvenu
                        </Typography>
                    </Toolbar>
                </AppBar>
                <Box
                    sx={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}
                >
                    <Card sx={{
                        backgroundColor: "rgba(4,4,4,.5)"
                    }}>
                        <CardContent>
                            <Stack sx={{ width: '100%' }} spacing={2}>
                                <Alert severity="info">Veuillez insérer l'identification de votre colis.</Alert>
                            </Stack>
                            <Box sx={{
                                marginTop: "15px"
                            }}>
                                <TextField
                                    sx={{ width: '100%', input: { color: 'white' } }}
                                    label="ID colis"
                                    type="text"
                                    name='idcolis'
                                    onChange={(e)=>{
                                        setIdcolis(e.target.value)
                                    }}
                                />
                                <Button
                                    loading={loading}
                                    sx={{ mt: 2 }}
                                    variant="contained"
                                    fullWidth
                                    type="submit"
                                    disabled={loading}
                                    onClick={getcolisInformation}
                                >
                                    {loading ? (
                                        <CircularProgress
                                            size={24}
                                            sx={{
                                                color: 'white',
                                            }}
                                        />
                                    ) : (
                                        'Valider'
                                    )}
                                </Button>
                            </Box>
                        </CardContent>
                    </Card>
                </Box>
            </Box>
        </ThemeProvider>
    )
}