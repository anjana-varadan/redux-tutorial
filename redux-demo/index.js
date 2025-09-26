const redux = require('redux');
const createStore = redux.createStore;
const bindActionCreators = redux.bindActionCreators;
const applyMiddleware = redux.applyMiddleware;

const reduxLogger = require('redux-logger');
const logger = reduxLogger.createLogger();

const CAKE_ORDERED = 'CAKE_ORDERED';
const CAKE_RESTOCKED = 'CAKE_RESTOCKED';
const ICE_ORDERED = 'ICE_ORDERED';
const ICE_RESTOCKED = 'ICE_RESTOCKED';

//action creator is a function that returns an action
function orderCake(){
    //action is an object with type property
    return{
    type: CAKE_ORDERED,
    quatity: 1
}}

function restockeCake(qty){
    return{
        type: CAKE_RESTOCKED,
        payload: qty
    }
}

function orderIce(){
    return{
        type: ICE_ORDERED,
        payload: 1
    }
}

function restockeIce(qty){
    return{
        type: ICE_RESTOCKED,
        payload: qty
    }
}


//state which is an object with numOfCakes property
// const initState = {numOfCakes:10, numOfIce: 20};

const initCakeState = {
    numOfCakes: 10
}
const initIceState = {
    numOfIce: 20
}

// Reducer: (prevState, action) => newState


const cakeReducer = (state=initCakeState, action) => {
    switch(action.type){
        case CAKE_ORDERED: 
        // return new state
        return{
            ...state,
            numOfCakes: state.numOfCakes - 1
        }
        case CAKE_RESTOCKED:
            return{
                ...state,
                numOfCakes: state.numOfCakes + action.payload
            }
        default: return state
    }
}

const iceReducer = (state=initIceState, action) => {
    switch(action.type){
        case ICE_ORDERED:
            return{
                ...state,
                numOfIce: state.numOfIce - 1
            }
        case ICE_RESTOCKED:return{
                ...state,
                numOfIce: state.numOfIce + action.payload
            }
        default: return state
    }
}

const rootReducer = redux.combineReducers({
    cake: cakeReducer,
    ice: iceReducer
})

//store
const store = createStore(rootReducer, applyMiddleware(logger));
console.log('Initial state', store.getState());
const unsubscribe = store.subscribe(() => {});
// store.dispatch(orderCake());
// store.dispatch(orderCake());
// store.dispatch(orderCake());
// store.dispatch(restockeCake(3));

const actions = bindActionCreators({orderCake, restockeCake, orderIce, restockeIce}, store.dispatch)
actions.orderCake();
actions.orderCake();
actions.orderCake();
actions.restockeCake(3);   
actions.orderIce();
actions.orderIce();
actions.restockeIce(2); 
unsubscribe();

