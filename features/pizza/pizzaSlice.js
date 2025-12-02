const createSlice = require('@reduxjs/toolkit').createSlice;
const initialState = {
  pizzaBase: 1000
}
const PizzaSlice = createSlice({
  name: "pizza",
  initialState,
  reducers: {
    pizza_order: (state) => {
      state.pizzaBase--
    }
  }
})

console.log(PizzaSlice)

module.exports = PizzaSlice.reducer;// Default Exports
module.exports.pizzaActions = PizzaSlice.actions;// Named Export