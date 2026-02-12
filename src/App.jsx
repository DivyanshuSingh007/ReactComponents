import Card from "./components/Card"
import './index.css'
export default function App(){
  const users = [
    {name: "Virat Kohli", img : "https://tse1.mm.bing.net/th/id/OIP.ciRmbju3InsYS098Jl46cgHaIX?pid=Api&P=0&h=180", nature : "batsman" ,age: 37},
    {name: "MS Dhoni", img : "https://tse2.mm.bing.net/th/id/OIP.4z2feTp_Mw25d-lmn1wMdQHaJI?pid=Api&P=0&h=180", nature : "wicketkeeper" ,age: 40},
    {name: "Ravindra Jadeja", img : "https://tse4.mm.bing.net/th/id/OIP.yxHangqka73AX_HIIL9mvwHaJQ?pid=Api&P=0&h=160", nature : "all-rounder" ,age: 35}
  ]
  return (
    <div>
      <h1>Users</h1>
      <div className="players">
        {users.map((user, index) => (
        <div key={index}><Card user={user} /></div>
      ))}
      </div>
    </div>
  )
}