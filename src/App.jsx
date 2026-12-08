// DO NOT DELETE

import './App.css'
import {useState} from 'react'
import { Header } from './Header'
import { Description } from './Description'
import { DogListContainer } from './DogListContainer'


/**
 * @type {() => JSX.Element}
 */
export const App = () => {
  const [dogUrl, setDogUrl] = useState("https://images.dog.ceo/breeds/spaniel-brittany/n02101388_6057.jpg")
  return (
    <div>
      <Header />
      <Description />
      <DogListContainer />
    </div>
  )
}