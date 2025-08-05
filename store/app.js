import { postApi } from '~/plugins/http'
const initialState = () => {
  return {
    extract: {}
  }
}
const state = () => {
  return initialState()
}

const mutations = {
  SET_EXTRACT_VALUE (state, payload) {
    state.extract = payload
  },
  RESET_APP_STATE (state) {
    /*
        FUNCTION:
        RESET TO INITIAL STATE. YOU WILL APPRECIATE THIS FUNCTIONALITY
        WHEN YOU ALREADY DEALING WITH COOKIE / LOCAL STORAGE
      */
    Object.assign(state, initialState())
  }
}

const getters = {
  extract: state => state.extract,
  token: state => state.token
}

const actions = {
  DOWLOAD_APP ({ commit }, payload) {
    return postApi('/consolidations/app', payload)
  }
}

// Export using named exports for Nuxt modules mode
export { state, getters, mutations, actions }
