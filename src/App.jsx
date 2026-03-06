import { Suspense } from 'react'
import './App.css'
import Countries from './Components/Countries/Countries'
import Test from './Components/test'

function App() {

  return (
    <>

      <marquee>Welcome to the Countries info</marquee>
      <Test></Test>
      {/* Components Section */}

      <Suspense fallback={"Your country is loading"}>
        <Countries />
      </Suspense>

      

    </>
  )
}

export default App
