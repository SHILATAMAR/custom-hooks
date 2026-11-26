import { useState } from 'react'
import './App.css'
import ToggleComponent from './components/ToggleComponent'
import CounterComponent from './components/CounterComponent'
import CounterWithStepComponent from './components/CounterWithStepComponent'
import InputComponent from './components/InputComponent'
import TextareaComponent from './components/TextareaComponent'
import PreviousComponent from './components/PreviousComponent'
import IntervalComponent from './components/IntervalComponent'
import TimeoutComponent from './components/TimeoutComponent'
import DocumentTitleComponent from './components/DocumentTitleComponent'
import WindowSizeComponent from './components/WindowSizeComponent'
import KeyPressComponent from './components/KeyPressComponent'

function App() {

  return (
    <>
      <h4> ex1 </h4>
      <ToggleComponent />
      <h4> ex2 </h4>
      <CounterComponent />
      <h4> ex3 </h4>
      <CounterWithStepComponent />
      <h4> ex4 </h4>
      <InputComponent />
      <h4> ex5 </h4>
      <TextareaComponent />
      <h4> ex6 </h4>
      <PreviousComponent />
      <h4> ex7 </h4>
      <IntervalComponent />
      <h4> ex8 </h4>
      <TimeoutComponent />
      <h4> ex9 </h4>
      <DocumentTitleComponent/>
      <h4> ex10 </h4>
      <WindowSizeComponent/>
      <h4> ex11 </h4>
      <KeyPressComponent/>
    </>
  )
}

export default App
