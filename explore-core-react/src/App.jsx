import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      
      <h1>Vite + React</h1>
      <Person></Person>
      <Sports></Sports>
      
    </>
  )
}

function Person() {
  const age = 17;
  const name = 'Jim'
  return (
    <>
    <p>I am a person: {name} {age}</p>
    </>
  )
}

function Sports() {
  return(
    <>
    <h3>Cricket</h3>
    </>
  )
}


function Pet(){
  <>
  return(
    <ol>
      <li>pakhi</li>
      <li>kola</li>
      <li>Jodu</li>
      <li>Modhu</li>
    </ol>
  )
  </>
}
export default App
