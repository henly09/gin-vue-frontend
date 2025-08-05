module.exports = {
  alias: {
    'vue$': 'vue/dist/vue.esm.js'
  },
  generate: {
    routes: ['404']
  },
  /*
  ** Headers of the page
  */
  head: {
    title: 'Admin Panel',
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: 'Admin Panel Boilerplate' }
    ],
    link: [
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
    ]
  },
  components: true,
  plugins: [
    '~/plugins/vuetify.js',
    '~/plugins/http.js',
    '~/plugins/sweetalert2.js',
    { src: '~/plugins/localStorage.js', ssr: false }
  ],
  css: [
    '~/assets/style/app.styl'
  ],
  env: {
    API_URL: 'http://localhost:8080' // Gin backend API
  },
  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: [
    // https://go.nuxtjs.dev/vuetify
    '@nuxtjs/vuetify'
  ],
  modules: [
    '@nuxtjs/pwa',
    '@nuxtjs/axios',
    '@nuxtjs/moment'
  ],
  /*
  ** If you  want to use static hosting use 'target: static' in order for the generate command to work properly.
  */

  // target: 'static',

  target: 'server', /* server hosting, when using build command */
  /*
  ** Customize the progress bar color
  */
  loading: '~/components/loading/PageLoading.vue',
  /*
  ** Build configuration
  */
  // Build Configuration: https://go.nuxtjs.dev/config-build
  build: {
    extend (config, ctx) {
      config.resolve.symlinks = false
    },
    postcss: null
  }
}
