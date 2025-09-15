import { configureStore, createSlice } from "@reduxjs/toolkit";

/* ---------------- Products Slice ---------------- */
const productSlice = createSlice({
  name: "products",
  initialState: {
    veg: [
      { id: 1, name: "Carrot", price: 30, image: "/Images/carrot.jpg" },
      { id: 2, name: "Potato", price: 25, image: "/Images/potato.jpg" },
      { id: 3, name: "Tomato", price: 20, image: "/Images/tomato.jpg" },
      { id: 4, name: "Cabbage", price: 40, image: "/Images/cabage.jpg" },
      { id: 5, name: "Spinach", price: 15, image: "/Images/spinach.jpg" },
      { id: 6, name: "Cauliflower", price: 45, image: "/Images/cauliflower.jpg" },
      { id: 7, name: "Onion", price: 28, image: "/Images/onion.jpg" },
      { id: 8, name: "Ladyfinger", price: 35, image: "/Images/ladyfingure.jpg" },
      { id: 9, name: "Brinjal", price: 22, image: "/Images/brinjal.jpg" },
      { id: 10, name: "Capsicum", price: 38, image: "/Images/capsicum.jpg" },
    ],
    Nonveg: [
      { id: 1, name: "Chicken", price: 200, image: "/Images/chicken.webp" },
      { id: 2, name: "Mutton", price: 450, image: "/mutton.jpg" },
      { id: 3, name: "Fish", price: 300, image: "/fish.jpg" },
      { id: 4, name: "Eggs", price: 60, image: "/eggs.jpg" },
      { id: 5, name: "Prawns", price: 500, image: "/prawns.jpg" },
      { id: 6, name: "Beaf", price: 600, image: "/beaf.jpg" },
      { id: 7, name: "Lobster", price: 800, image: "/lobster.jpg" },
      { id: 8, name: "Sausages", price: 120, image: "/saseges.jpg" },
      { id: 9, name: "Bacon", price: 180, image: "/bacon.jpg" },
      { id: 10, name: "Duck", price: 250, image: "/duck.jpg" },
    ],
    Chocolate: [
      { id: 1, name: "Dairy Milk", price: 50, image: "/dairymilk.jpg" },
      { id: 2, name: "KitKat", price: 45, image: "/kitkat.jpg" },
      { id: 3, name: "Snickers", price: 60, image: "/snikers.jpg" },
      { id: 4, name: "Munch", price: 30, image: "/munch.jpg" },
      { id: 5, name: "Ferrero Rocher", price: 120, image: "/ferraro.jpg" },
      { id: 6, name: "Bounty", price: 40, image: "/bounty.jpg" },
      { id: 7, name: "Perk", price: 35, image: "/perk.jpg" },
      { id: 8, name: "Mars", price: 55, image: "/mers.jpg" },
      { id: 9, name: "Toblerone", price: 150, image: "/Toblerone.jpg" },
      { id: 10, name: "Cadbury Gems", price: 25, image: "/Cadbury Gems.jpg" },
      { id: 11, name: "Bournville", price: 80, image: "/Bournville.jpg" },
      { id: 12, name: "Galaxy", price: 60, image: "/Galaxy.jpg" },
      { id: 13, name: "Twix", price: 50, image: "/Twix.jpg" },
      { id: 14, name: "Kinder Joy", price: 90, image: "/Kinder Joy.jpg" },
      { id: 15, name: "Choco Pie", price: 35, image: "/Choco Pie.jpg" },
      { id: 16, name: "Dubai Kunafa", price: 250, image: "/Dubai Kunafa.jpg" },
    ],
    SoftDrinks: [
      { id: 1, name: "Coca Cola", price: 50, image: "/cola.jpg" },
      { id: 2, name: "Pepsi", price: 45, image: "/pepsi.jpg" },
      { id: 3, name: "Sprite", price: 40, image: "/sprite.jpg" },
      { id: 4, name: "Fanta", price: 40, image: "/fanta.jpg" },
      { id: 5, name: "Mountain Dew", price: 55, image: "/mountain dew.jpg" },
      { id: 6, name: "7 Up", price: 45, image: "/7up.jpg" },
      { id: 7, name: "Mirinda", price: 40, image: "/merinda.jpg" },
      { id: 8, name: "Red Bull", price: 100, image: "/redbull.jpg" },
      { id: 9, name: "Thums Up", price: 50, image: "/thumbs up.jpg" },
      { id: 10, name: "Maaza", price: 45, image: "/maza.jpg" },
      { id: 11, name: "Slice", price: 45, image: "/slice.jpg" },
      { id: 12, name: "Appy Fizz", price: 50, image: "/fizz.jpg" },
      { id: 13, name: "Peach Drink", price: 55, image: "/PEACH DRINK.jpg" },
      { id: 14, name: "Orange Crush", price: 40, image: "/orange.jpg" },
      { id: 15, name: "Lemonade", price: 35, image: "/lemonade.jpg" },
    ],
  },
  reducers: {},
});

/* ---------------- Cart Slice ---------------- */
const savedCart = JSON.parse(localStorage.getItem("cart")) || [];

const cartSlice = createSlice({
  name: "cart",
  initialState: savedCart,
  reducers: {
    addToCart: (state, action) => {
      const item = state.find((i) => i.id === action.payload.id);
      if (item) {
        item.quantity += 1;
      } else {
        state.push({ ...action.payload, quantity: 1 });
      }
      localStorage.setItem("cart", JSON.stringify(state));
    },
    removeFromCart: (state, action) => {
      const updatedCart = state.filter((i) => i.id !== action.payload.id);
      localStorage.setItem("cart", JSON.stringify(updatedCart));
      return updatedCart;
    },
    incrementQuantity: (state, action) => {
      const item = state.find((i) => i.id === action.payload.id);
      if (item) {
        item.quantity += 1;
      }
      localStorage.setItem("cart", JSON.stringify(state));
    },
    decrementQuantity: (state, action) => {
      const index = state.findIndex((i) => i.id === action.payload.id);
      if (index !== -1) {
        if (state[index].quantity > 1) {
          state[index].quantity -= 1;
        } else {
          state.splice(index, 1);
        }
      }
      localStorage.setItem("cart", JSON.stringify(state));
    },
    clearCart: () => {
      localStorage.removeItem("cart");
      return [];
    },
  },
});

/* ---------------- Orders Slice ---------------- */
const ordersSlice = createSlice({
  name: "orders",
  initialState: [],
  reducers: {
    addOrder: (state, action) => {
      state.push(action.payload);
    },
  },
});

/* ---------------- User Slice ---------------- */
const savedUser = JSON.parse(localStorage.getItem("user")) || null;

const userSlice = createSlice({
  name: "user",
  initialState: savedUser, // ✅ Load saved user if available
  reducers: {
    signup: (state, action) => {
      localStorage.setItem("user", JSON.stringify(action.payload));
      return action.payload;
    },
    login: (state, action) => {
      localStorage.setItem("user", JSON.stringify(action.payload));
      return action.payload;
    },
    logout: () => {
      localStorage.removeItem("user");
      return null;
    },
  },
});

/* ---------------- Export Actions ---------------- */
export const {
  addToCart,
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
  clearCart,
} = cartSlice.actions;

export const { addOrder } = ordersSlice.actions;

export const { signup, login, logout } = userSlice.actions;

/* ---------------- Configure Store ---------------- */
const store = configureStore({
  reducer: {
    products: productSlice.reducer,
    cart: cartSlice.reducer,
    orders: ordersSlice.reducer,
    user: userSlice.reducer, // ✅ added user reducer
  },
});

export default store;
