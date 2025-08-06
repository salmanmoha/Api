import axios from "axios"
import { useEffect, useState } from "react"

function App (){

  const [Data,setData] = useState([])
  
  const handleRead = ()=>{
    axios.get("https://jsonplaceholder.typicode.com/posts").then((response)=>{
      setData(response.data)
    })
  }
  useEffect(()=>{
    handleRead()
  },[])
  return <>

  {/* <button className="bg-yellow-300 px-8 py-1" onClick={handleRead}>click</button> */}
  <table className="ml-10 mt-10 w-[90%]">
    <thead>
      <tr className="bg-teal-500 text-3xl font-semibold text-center">
        <td className="px-12 py-3">Userid</td>
        <td className="px-12 py-3">ID</td>
        <td className="px-12 py-3">Tittle</td>
        <td className="px-12 py-3">Body</td>
      </tr>
    </thead>
    {
      Data.map((item) => {
        return <tbody>
        <tr>
          <td className="px-12 border-black text-center border-l-2 border-r-2 border-b-2 text-2xl">{item.userId}</td>
          <td className="px-12 border-black text-center border-l-2 border-r-2 border-b-2 text-2xl">{item.id}</td>
          <td className="px-12 border-black text-center border-l-2 border-r-2 border-b-2 text-2xl">{item.title}</td>
          <td className="px-12 border-black text-center border-l-2 border-r-2 border-b-2 text-2xl">{item.body}</td>
        </tr>
      </tbody>
      })
    }
  
  </table>
  
  </>
}
export default App