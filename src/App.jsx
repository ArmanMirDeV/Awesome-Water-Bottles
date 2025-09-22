
import { Suspense } from 'react'
import './App.css'
import Bottles from './components/bottles/Bottles'

/* const bottlesPromise = fetch('./bottles.json').then(res => res.json());

const bottlesPromise2 = fetch('https://raw.githubusercontent.com/ArmanMirDeV/Bottles-data/refs/heads/main/bottles.json').then(res => res.json()) */


const bottlesPromise = fetch('./bottles.json').then(res => res.json());


function App() {

  return (
    <>
      <h1>Buy Awesome Water Bottles</h1>
      <Suspense fallback={<h3>Bottles are loading...</h3>} >
        <Bottles bottlesPromise={bottlesPromise} ></Bottles>
      </Suspense>

    </>
  )
}

export default App









/* 
  const bottles = [
    { id: 1, name: 'Pink Nikee Bottle', price: 250, color: 'pink' },
    { id: 2, name: 'Pink Nikee Bottle', price: 250, color: 'pink' },
    { id: 3, name: 'Pink Nikee Bottle', price: 250, color: 'pink' },
    { id: 4, name: 'Pink Nikee Bottle', price: 250, color: 'pink' },
    { id: 5, name: 'Pink Nikee Bottle', price: 250, color: 'pink' },
    { id: 6, name: 'Pink Nikee Bottle', price: 250, color: 'pink' },
    { id: 7, name: 'Pink Nikee Bottle', price: 250, color: 'pink' },
    { id: 8, name: 'Pink Nikee Bottle', price: 250, color: 'pink' },
    { id: 9, name: 'Pink Nikee Bottle', price: 250, color: 'pink' },
    { id: 10, name: 'Pink Nikee Bottle', price: 250, color: 'pink' }
  ]
 */