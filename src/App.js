import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import './App.css';
import Root from './components/Root';
import Home from './components/Home';
import Movies from './components/Movies';
import Recommend from './components/Recommend';
import Login from './components/Login'

function App() {

  const reactObj = createBrowserRouter([
    {
      path:'/',
      element:<Root/>,
      children:[
        {
          path:'/',
          element:<Home/>
        },
        {
          path:'/movies',
          element:<Movies/>
        },
        {
          path:'/recommend',
          element:<Recommend/>
        },
        {
          path:'/login',
          element:<Login/>
        }
      ]
    }
  ])

  return (
    <div className='main'>
      <RouterProvider router={reactObj}/>  
    </div>
  );
}

export default App;
