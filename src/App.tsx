import { Dashboard } from './pages/Dashboard'
import { Navbar } from './components/Nav'
import { Footer } from './components/Footer'

function App() {


  return (
    <div className="h-full w-full flex flex-col bg-gray-100">
      <Navbar/>
      <Dashboard/>
      <Footer/>
    </div>
  )
}

export default App
