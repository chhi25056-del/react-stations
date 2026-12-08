// @ts-check
import { useState, useEffect } from "react"
import DogImage from "./DogImage"
import BreedsSelect from "./BreedsSelect"

export const DogListContainer = () => {
  /** @type {[string[], Function]} */
  const [dogList, setDogList] = useState([])
  /** @type {[string[], Function]} */
  const [breeds, setBreeds] = useState([])
const [selectedBreed, setSelectedBreed] = useState("") // 初期値は空文字にする
  // 初回レンダリング時に犬種一覧を取得
  useEffect(() => {
  const fetchBreeds = async () => {
    const response = await fetch("https://dog.ceo/api/breeds/list/all")
    const data = await response.json()
    const breedList = Object.keys(data.message)
    setBreeds(breedList)
    // 取得したリストの先頭を必ず初期値としてセットする
    if (breedList.length > 0) {
      setSelectedBreed(breedList[0])
    }
  }
  fetchBreeds()
}, [])

  // 「表示」ボタンクリック時に選択中の犬種の画像リストを取得
  const fetchDogImages = async () => {
    if (!selectedBreed) return
    const response = await fetch(
      `https://dog.ceo/api/breed/${selectedBreed}/images/random/12`
    )
    const data = await response.json()
    setDogList(data.message)
  }

  return (
    <div>
      <div>
        <BreedsSelect
          breeds={breeds}
          selectedBreed={selectedBreed}
          setSelectedBreed={setSelectedBreed}
        />
        <button onClick={fetchDogImages}>表示</button>
      </div>

      <div>
        {dogList.map((url, index) => (
          <DogImage key={index} imageUrl={url} />
        ))}
      </div>
    </div>
  )
}

export default DogListContainer