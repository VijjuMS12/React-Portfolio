import App from '../App'
import HomePage from '../Pages/HomePage/HomePage'
import ProjectPage from '../Pages/ProjectPage/ProjectPage'
import ProjectDetails from '../Pages/ProjectDetails/ProjectDetails'

import { createBrowserRouter } from 'react-router-dom'

const my_router = createBrowserRouter(
    [
        {
            element: <App/>,
            children: [
                {
                    path:'/',
                    element:<HomePage/>

                },
                {
                    path:'/project',
                    element: <ProjectPage/>

                },
                {
                    path:'/project/:id',
                    element: <ProjectDetails />
                }
            ]
        }
    ]
)
export default my_router;