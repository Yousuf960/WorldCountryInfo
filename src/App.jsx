import { Suspense } from 'react'
import './App.css'
import Countries from './Components/Countries/Countries'

function App() {

  return (
    <>

      <marquee>Welcome to the Countries info</marquee>
      {/* Components Section */}

      <Suspense fallback={"Your country is loading"}>
        <Countries />
      </Suspense>

    </>
  )
}

export default App
