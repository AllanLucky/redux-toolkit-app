const { pizzaActions } = require("../pizza/pizzaSlice");

const createSlice = require("@reduxjs/toolkit").createSlice;
const initialState = {
  burgerBurns: 500
}

const burgerSlice = createSlice({
  name: "burger",
  initialState,
  reducers: {
    burger_order: (state) => {
      state.burgerBurns--;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(pizzaActions.pizza_order, (state) => {
      state.burgerBurns--;
    })
  }
})

module.exports = burgerSlice.reducer;
module.exports.burgerActions = burgerSlice.actions;