<template>
  <div class="product-list">
    <h2>Liste des produits</h2>
    <div v-if="products.length === 0">Chargement des produits...</div>
    <div v-else class="product" v-for="product in products" :key="product.id">
      <img :src="product.image" alt="Image du produit" width="100" />
      <h3>{{ product.title }}</h3>
      <p>{{ product.price }} €</p>
      <button @click="addToCart(product)">Ajouter au panier</button>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
  name: 'ProductList',
  computed: {
    ...mapGetters(['productList']),
    products() {
      return this.productList;
    }
  },
  methods: {
    ...mapActions(['fetchProducts']),
    addToCart(product) {
      this.$store.commit('addToCart', product);
    }
  },
  mounted() {
    this.fetchProducts();
  }
};
</script>

<style scoped>
.product-list {
  padding: 20px;
}
.product {
  border: 1px solid #ccc;
  margin-bottom: 15px;
  padding: 10px;
  border-radius: 5px;
}
button {
  background-color: #42b983;
  color: white;
  border: none;
  padding: 8px 12px;
  cursor: pointer;
}
button:hover {
  background-color: #369870;
}
</style>
