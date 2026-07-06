import { useState, useEffect} from 'react'
import axios from 'axios'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [array, setArray] = useState([])
  const test = ['me', 'myself', 'i']
  const fetchAPI = async ()=>{
    const response = await axios.get("http://localhost:8080/api")
    setArray(response.data)
   
    console.log(response.data)
  }

  useEffect(()=>{
    fetchAPI()
    
  }, [])

  return (
    <>
  {
    test.map((i, index)=>{
      return (
        <div key= {index} >
            <p>
              {i}
            </p>
        </div>
      )
    })
  }
    </>
  )
}

export default App
