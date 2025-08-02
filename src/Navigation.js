import { Routes, Route } from 'react-router-dom'
import {
    HomeScreen,
    Pack1Screen,
    Pack2Screen,
    Pack3Screen,
    ColisFormulaireScreen
} from './features'

function Navigation() {
    const allComponents = [
        {
            id: 1,
            path: '/',
            components: <ColisFormulaireScreen />,
        },
        {
            id: 2,
            path: '/pack1',
            components: <Pack1Screen />,
        },
        {
            id: 3,
            path: '/pack2',
            components: <Pack2Screen />,
        },
        {
            id: 4,
            path: '/pack3',
            components: <Pack3Screen />,
        },
        {
            id: 1,
            path: '/home',
            components: <HomeScreen />,
        }
    ]

    return (
        <>
            <Routes>
                {allComponents.map((component) => {
                    return (
                        <Route
                            path={component.path}
                            element={component.components}
                            key={component.id}
                        />
                    )
                })}
            </Routes>
        </>
    )
}

export default Navigation
