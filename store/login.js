import { postApi } from '~/plugins/http'

const initialState = () => {
  return {
    user: {},
    token: null,
    isAuthenticated: false
  }
}

const state = () => {
  return initialState()
}

const mutations = {
  SET_USER (state, user) {
    state.user = user
    state.isAuthenticated = true
    if (process.client) {
      localStorage.setItem('user', JSON.stringify(user))
    }
  },
  SET_TOKEN (state, token) {
    state.token = token
    if (process.client) {
      localStorage.setItem('token', token)
    }
  },
  LOGOUT (state) {
    Object.assign(state, initialState())
    if (process.client) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    }
  }
}

const getters = {
  user: state => state.user,
  token: state => state.token,
  isAuthenticated: state => state.isAuthenticated
}

const actions = {
  async login ({ commit }, credentials) {
    try {
      const response = await postApi('/login', credentials)
      const { token, user } = response.data
      
      commit('SET_TOKEN', token)
      commit('SET_USER', user)
      
      return response
    } catch (error) {
      throw error
    }
  },
  
  async register ({ commit }, userData) {
    try {
      const response = await postApi('/register', userData)
      return response
    } catch (error) {
      throw error
    }
  },
  
  async logout ({ commit }) {
    try {
      // Call backend logout (optional for JWT)
      await postApi('/logout')
    } catch (error) {
      // Continue with logout even if backend call fails
    } finally {
      commit('LOGOUT')
    }
  },
  
  // Initialize auth state from localStorage
  initAuth ({ commit }) {
    if (process.client) {
      const token = localStorage.getItem('token')
      const user = localStorage.getItem('user')
      
      if (token) {
        commit('SET_TOKEN', token)
        if (user) {
          try {
            commit('SET_USER', JSON.parse(user))
          } catch (error) {
            console.error('Failed to parse user data from localStorage')
            localStorage.removeItem('user')
          }
        }
      }
    }
  }
}

// Export using named exports for Nuxt modules mode
export { state, getters, mutations, actions }
