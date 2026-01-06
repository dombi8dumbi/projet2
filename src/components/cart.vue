<template>
  <div class="cart">
    <h2>Mon panier</h2>
    <div v-if="cart.length === 0">Le panier est vide.</div>
    <div v-else class="cart-item" v-for="item in cart" :key="item.id">
      <img :src="item.image" alt="Image du produit" width="80" />
      <h3>{{ item.title }}</h3>
      <p>{{ item.price }} €</p>
      <button @click="removeFromCart(item.id)">Retirer du panier</button>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex';

export default {
  name: 'Cart',
  computed: {
    ...mapGetters(['cartItems']),
    cart() {
      return this.cartItems;
    }
  },
  methods: {
    removeFromCart(id) {
      this.$store.commit('removeFromCart', id);
    }
  }
};
</script>

<style scoped>
.cart {
  padding: 20px;
  background-color: #f9f9f9;
}
.cart-item {
  border: 1px solid #ddd;
  margin-bottom: 10px;
  padding: 10px;
  border-radius: 5px;
}
button {
  background-color: #ff4d4d;
  color: white;
  border: none;
  padding: 8px 12px;
  cursor: pointer;
}
button:hover {
  background-color: #cc0000;
}
</style>
