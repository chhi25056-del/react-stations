// @ts-check
import { useState } from "react"
import DogImage from "./DogImage"

export const Description = () => {
  const [dogUrl, setDogUrl] = useState("https://images.dog.ceo/breeds/spaniel-brittany/n02101388_6057.jpg")
  
  return <>
  <p>犬の画像を表示するアプリです。</p>
  <button onClick={() => {
        fetch("https://dog.ceo/api/breeds/image/random")
          .then(res => res.json())
          .then(data => {
            setDogUrl(data.message)
          })  
      }}>更新</button>
  <DogImage imageUrl={dogUrl} />
  </>
}

export default Description
