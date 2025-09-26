const redux = require("redux");
const createStore = redux.createStore;
const produce = require("immer").produce;

const initState = {
  name: "Anjana",
  address: {
    street: "123 Main St",
    city: "Wonderland",
    state: "CA",
  },
};

const STREET_UPDATED = "STREET_UPDATED";

function updateStreet(street) {
  return {
    type: STREET_UPDATED,
    payload: street,
  };
}

const reducer = (state = initState, action) => {
  switch (action.type) {
    case STREET_UPDATED:
      //     return{
      //         ...state,
      //         address: {
      //             ...state.address,
      //             street: action.payload
      //     }
      // }

      //immer translate the above code to below code
      return produce(state, (draft) => {
        draft.address.street = action.payload;
      });
    default: {
      return state;
    }
  }
};

const store = createStore(reducer);
console.log("Initial state", store.getState());
const unsubscribe = store.subscribe(() =>
  console.log("Updated state", store.getState())
);
store.dispatch(updateStreet("456 New St"));
unsubscribe();
