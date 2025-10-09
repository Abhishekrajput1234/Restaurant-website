import React from "react"
import { BrowserRouter,Routes,Route } from "react-router-dom"
import Homepage from "./Home"
import Aboutpage from "./About"
import Gallerypage from "./Gallery"
import Contactpage from "./Contact"

export default function Apppage(){
  return(<>
<BrowserRouter>

<Routes>

  <Route path="/" element={<Homepage/>}/>
  <Route path="/About" element={<Aboutpage/>}/>
  <Route path="/Gallery" element={<Gallerypage/>}/>
  <Route path="/contact" element={<Contactpage/>}/>
</Routes>
</BrowserRouter>
  


  </>)
}