import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import FirstComponent from './components/FirstComponent'
import MainGoal from './components/MainGoal'
import ConnectWithUs from './components/ConnectWithUs'
import CourseGoal from './components/CourseGoal'
import 'bootstrap/dist/css/bootstrap.min.css'
import { objetivos, userData, cGoalData } from './data/ourData'
import Login from './components/Login'
import Discount from './components/Discount'
import Delete from './components/Delete'
import CardBox from './components/cards/CardBox'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Homepage } from './pages/Homepage'
import { ContentPage } from './pages/ContentPage'
import ErrorPage from './pages/Error'
import CoursesList from './pages/CoursesList'
import CourseDetail from './pages/CourseDetail'
import ChristmasGifts from './pages/ChristmasGifts'
import FrontOffice from './components/layouts/FrontOffice'
import GiftDetail from './pages/GiftDetail'

const routes = createBrowserRouter([
  {
    path: '/',
    errorElement: <ErrorPage />,
    element: <FrontOffice />,
    children: [
      { path: '/', element: <Homepage /> },
      { path: '/content', element: <ContentPage /> },
      { path: '/courses', element: <CoursesList /> },
      { path: '/course-detail/:name', element: <CourseDetail />},
      { path: '/christmas-gifts', element: <ChristmasGifts /> },
      { path: '/gift-detail/:id', element: <GiftDetail />},
      
    ]
  }
]);


function App() {
  const [count, setCount] = useState(0)
  
  return <RouterProvider router={routes} />

  //   return (
  //   <>
  //   <CardBox />
  //   <Login />
  //   <FirstComponent />
  //   <MainGoal objetivos={objetivos[0]} />
  //   <MainGoal objetivos={objetivos[1]} />
  //   <MainGoal objetivos={objetivos[2]} />
  //   <Delete /> 
  //   <CourseGoal /> 
  //   {/* //nome da propriedade do dado é igual ao nome da propriedade do componente, então podemos usar o spread operator {...cGoals} para passar as propriedades title e description para o componente CourseGoal. */}
  //     <Discount />
  //     <section id="center">
        
  //       <div className="hero">
  //         <img src={heroImg} className="base" width="170" height="179" alt="" />
  //         <img src={reactLogo} className="framework" alt="React logo" />
  //         <img src={viteLogo} className="vite" alt="Vite logo" />
  //       </div>
  //       <div>
  //         <h1>React em SD</h1>
  //         <p>
  //           Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
  //         </p>
  //       </div>
  //       <button
  //         type="button"
  //         className="counter"
  //         onClick={() => setCount((prev) => prev + 1)}
  //       >
  //         Count is {count}
  //       </button>
  //     </section>

  //     <div className="ticks"></div>

  //     <section id="next-steps">
  //       <div id="docs">
  //         <svg className="icon" role="presentation" aria-hidden="true">
  //           <use href="/icons.svg#documentation-icon"></use>
  //         </svg>
  //         <ConnectWithUs firstName={userData.firstName} email={userData.email} />
  //         <ul>
  //           <li>
  //             <a href="https://vite.dev/" target="_blank">
  //               <img className="logo" src={viteLogo} alt="" />
  //               Explore Vite
  //             </a>
  //           </li>
  //           <li>
  //             <a href="https://react.dev/" target="_blank">
  //               <img className="button-icon" src={reactLogo} alt="" />
  //               Learn more
  //             </a>
  //           </li>
  //         </ul>
  //       </div>
  //       <div id="social">
  //         <svg className="icon" role="presentation" aria-hidden="true">
  //           <use href="/icons.svg#social-icon"></use>
  //         </svg>
  //         <ConnectWithUs firstName="Bruno" email="coordenador@example.com" />
  //         <ul>
  //           <li>
  //             <a href="https://github.com/vitejs/vite" target="_blank">
  //               <svg
  //                 className="button-icon"
  //                 role="presentation"
  //                 aria-hidden="true"
  //               >
  //                 <use href="/icons.svg#github-icon"></use>
  //               </svg>
  //               GitHub
  //             </a>
  //           </li>
  //           <li>
  //             <a href="https://chat.vite.dev/" target="_blank">
  //               <svg
  //                 className="button-icon"
  //                 role="presentation"
  //                 aria-hidden="true"
  //               >
  //                 <use href="/icons.svg#discord-icon"></use>
  //               </svg>
  //               Discord
  //             </a>
  //           </li>
  //           <li>
  //             <a href="https://x.com/vite_js" target="_blank">
  //               <svg
  //                 className="button-icon"
  //                 role="presentation"
  //                 aria-hidden="true"
  //               >
  //                 <use href="/icons.svg#x-icon"></use>
  //               </svg>
  //               X.com
  //             </a>
  //           </li>
  //           <li>
  //             <a href="https://bsky.app/profile/vite.dev" target="_blank">
  //               <svg
  //                 className="button-icon"
  //                 role="presentation"
  //                 aria-hidden="true"
  //               >
  //                 <use href="/icons.svg#bluesky-icon"></use>
  //               </svg>
  //               Bluesky
  //             </a>
  //           </li>
  //         </ul>
  //       </div>
  //     </section>

  //     <div className="ticks"></div>
  //     <section id="spacer"></section>
  //   </>
  // )
}

export default App
