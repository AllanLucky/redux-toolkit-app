const store = require('./app/store');
const { burgerActions } = require('./features/burger/burgerSlice');
const { pizzaActions } = require('./features/pizza/pizzaSlice');
const { fetchProducts } = require('./features/products/productSlice');
console.log("Initial State", store.getState());

const unsubsribe = store.subscribe(() => {
  console.log("Update State", store.getState());

})
store.dispatch(fetchProducts()).then(()=>{
   console.log("Final State after updated", store.getState());
})
// store.dispatch(pizzaActions.pizza_order());
// store.dispatch(pizzaActions.pizza_order());
// store.dispatch(burgerActions.burger_order())
// store.dispatch(burgerActions.burger_order())

unsubsribe();
