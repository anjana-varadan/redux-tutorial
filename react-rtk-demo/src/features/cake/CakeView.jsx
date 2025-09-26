import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { order, restock } from './cakeSlice'

const CakeView = () => {
    const numberOfCakes = useSelector(state => state.cake.numOfCake)
    const dispatch = useDispatch()

    const handleOrder = ()=>{dispatch(order())}
    const handleRestock = ()=>{dispatch(restock(5))}
  return (
    <div>
        <h2>Number of cakes - {numberOfCakes} </h2>
        <button onClick={handleOrder}>Order cake</button>
        <button onClick={handleRestock}>Restock cake</button>
    </div>
  )
}

export default CakeView