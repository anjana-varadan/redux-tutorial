const createSlice = require('@reduxjs/toolkit').createSlice;

const initState ={
    numOfIce: 20
}

const icecreamSlice = createSlice({
    name: 'icecream',
    initialState: initState,
    reducers: {
        ordered:(state)=>{
            state.numOfIce--
        },
        restocked:(state,action)=>{
            state.numOfIce += action.payload
        }
    },
    extraReducers:(builder)=>{
        builder.addCase('cake/ordered', (state)=>{
            state.numOfIce--
        })
}
})

module.exports = icecreamSlice.reducer
module.exports.icecreamActions = icecreamSlice.actions

