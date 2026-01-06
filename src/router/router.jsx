import App from '../App'
import HomePage from '../Pages/HomePage/HomePage'
import ProjectPage from '../Pages/ProjectPage/ProjectPage'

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
                    path:'/projects',
                    element: <ProjectPage/>

                }
            ]
        }
    ]
)
export default my_router;