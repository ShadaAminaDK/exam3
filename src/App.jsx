import React from "react";

import Header from './components/Header.jsx'
import Event_Detail from './components/Event_Detail.jsx'
import Call_to_Action from './components/Call_to_Action.jsx'
import Schedule from './components/Schedule.jsx'
import Speakers from './components/Speakers.jsx'
import Footer from './components/Footer.jsx'

function App() {

  return (
    <div>
    <Header />
    <Event_Detail />
    <Call_to_Action />
    <Schedule />
    <Speakers />
    <Footer />
    </div>
  )
}

export default App;
