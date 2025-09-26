import { createSlice } from "@reduxjs/toolkit";
import { order as cakeOrdered } from '../cake/cakeSlice';

const initState ={
    numOfIce: 20
}

const icecreamSlice = createSlice({
    name: 'icecream',
    initialState: initState,
    reducers: {
        order:(state)=>{
            state.numOfIce--  
        },
        restock:(state,action)=>{
            state.numOfIce += action.payload
        }
    },
    extraReducers:(builder)=>{
        builder.addCase(cakeOrdered, (state)=>{
            state.numOfIce--
        })
}
})

export default icecreamSlice.reducer
export const {order, restock} = icecreamSlice.actions