import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { order, restock } from './icecreamSlice'



const IcecreamView = () => {
    const numberOfIcecreams = useSelector(state => state.icecream.numOfIce)
    const dispatch = useDispatch()
    const [count, setCount] = React.useState(0);
  return (
    <div>
        <h2>Number of icecreams - {numberOfIcecreams}</h2>
        <button onClick={()=>dispatch(order())}>Order icecream</button>
        <input type="number" value={count} onChange={(e)=>setCount(parseInt(e.target.value))}/>
        <button onClick={()=>dispatch(restock(count))}>Restock icecream</button>
    </div>
  )
}

export default IcecreamView