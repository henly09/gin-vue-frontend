import { getApi, postApi, putApi, deleteApi } from '~/plugins/http'

const state = () => ({
  products: [],
  loading: false
})

const mutations = {
  SET_PRODUCTS(state, products) {
    state.products = products
  },
  SET_LOADING(state, loading) {
    state.loading = loading
  },
  ADD_PRODUCT(state, product) {
    state.products.push(product)
  },
  UPDATE_PRODUCT(state, updatedProduct) {
    const index = state.products.findIndex(p => p.id === updatedProduct.id)
    if (index !== -1) {
      state.products.splice(index, 1, updatedProduct)
    }
  },
  REMOVE_PRODUCT(state, productId) {
    state.products = state.products.filter(p => p.id !== productId)
  }
}

const actions = {
  async getProducts({ commit }) {
    commit('SET_LOADING', true)
    try {
      const response = await getApi('/products')
      commit('SET_PRODUCTS', response.data.products || [])
      return response
    } catch (error) {
      throw error
    } finally {
      commit('SET_LOADING', false)
    }
  },

  async createProduct({ commit }, productData) {
    try {
      const response = await postApi('/products', productData)
      commit('ADD_PRODUCT', response.data.product)
      return response
    } catch (error) {
      throw error
    }
  },

  async updateProduct({ commit }, { id, data }) {
    try {
      const response = await putApi(`/products/${id}`, data)
      commit('UPDATE_PRODUCT', response.data.product)
      return response
    } catch (error) {
      throw error
    }
  },

  async deleteProduct({ commit }, productId) {
    try {
      const response = await deleteApi(`/products/${productId}`)
      commit('REMOVE_PRODUCT', productId)
      return response
    } catch (error) {
      throw error
    }
  }
}

const getters = {
  products: state => state.products,
  loading: state => state.loading
}

// Export using named exports for Nuxt modules mode
export { state, mutations, actions, getters }
