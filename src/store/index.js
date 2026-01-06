import { createStore } from 'vuex';
import axios from 'axios';

export default createStore({
  state: {
    products: [],
    cart: []
  },
  mutations: {
    setProducts(state, products) {
      state.products = products;
    },
    addToCart(state, product) {
      state.cart.push(product);
    },
    removeFromCart(state, productId) {
      state.cart = state.cart.filter(p => p.id !== productId);
    }
  },
  actions: {
    async fetchProducts({ commit }) {
      try {
        const response = await axios.get('https://fakestoreapi.com/products');
        commit('setProducts', response.data);
      } catch (error) {
        console.error('Erreur lors du chargement des produits :', error);
      }
    }
  },
  getters: {
    productList: state => state.products,
    cartItems: state => state.cart
  }
});

