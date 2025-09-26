import {createSlice} from '@reduxjs/toolkit';

const initState ={
    numOfCake:20
}

const cakeSlice = createSlice({
    name: 'cake',
    initialState: initState,
    reducers: {
        order:(state)=>{
            state.numOfCake--
        },
        restock:(state,action)=>{
            state.numOfCake += action.payload   
        }
    }
})

export default cakeSlice.reducer
export  const {order, restock} = cakeSlice.actions
//Action: an object with type property