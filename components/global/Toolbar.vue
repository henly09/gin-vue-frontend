<template>
    <v-app-bar 
      app fixed 
      color="white"
      elevation="1"
    >
      <breadcrumbList/>
      <!-- <v-app-bar-nav-icon @click="showNav"></v-app-bar-nav-icon> -->

      <!-- <v-toolbar-title>Title</v-toolbar-title> -->

      <v-spacer></v-spacer>
      

      <v-menu
        v-model="menu"
        :close-on-content-click="false"
        :nudge-width="200"
        offset-x
        offset-y
        nudge-bottom="15"
      >
        <template v-slot:activator="{ on, attrs }">
          <v-btn 
            depressed 
            class="px-0" 
            v-bind="attrs"
            v-on="on">
            <v-avatar size="30">
                <v-img :src="imgs.emptyImg"></v-img>
            </v-avatar>
            <v-icon>arrow_drop_down</v-icon>
          </v-btn>
        </template>

        <v-card>
          <v-list>
            <v-list-item>
              <v-list-item-avatar size="60">
                <v-img :src="imgs.emptyImg"></v-img>
              </v-list-item-avatar>

              <v-list-item-content>
                <v-list-item-title style="color: #76838f;font-size: 14px;">{{ this.form.name | capitalfirst}}</v-list-item-title>
                <v-list-item-subtitle style="color: #76838f">{{ this.form.email }}</v-list-item-subtitle>
              </v-list-item-content>
            </v-list-item>
          </v-list>

          <v-divider></v-divider>

          <v-list class="mx-5 px-5">
            <v-list-item @click="profileBtn()">
              <v-layout align-content-center>
                <v-icon color="#76838f" class="mr-2">person</v-icon>
                <v-list-item-title style="color: #76838f">Profile</v-list-item-title>
              </v-layout>
            </v-list-item>

            <v-list-item @click="homeBtn()">
              <v-layout align-content-center>
                <v-icon color="#76838f" class="mr-2">home</v-icon>
                <v-list-item-title style="color: #76838f">Home</v-list-item-title>
              </v-layout>
            </v-list-item>
          </v-list>

          <v-card-actions 
              class="mx-4">
            <v-btn
              block class="mb-4"
              color="#fa2a00"
              style="color: white"
              @click="logout"
            >
              Logout
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-menu>
    </v-app-bar>
  
</template>

<script>
  import Global from '~/plugins/mixins/global'
  import Imagepath from '~/plugins/mixins/imagepath'
  import { mapMutations, mapGetters } from 'vuex'

  export default {
    props: {
      users: Object,
      choices: Array
      // title: Object
    },
    data: () => ({
      model: 1,
      upload: false,
      changepass: false,
      form: {},
      menu: false
    }),
    mixins: [Global,Imagepath],
    computed: {
      ...mapGetters('storeevents', ['dynamicToolbarName']),
      ...mapGetters('navbarevents', ['nav']),
      ...mapGetters('login', ['loginUser']),

      display () {
        return window.location.pathname === '/manager-user'
      }
    },
    watch: {
      'loginUser': {
        handler () {
          this.getProfile()
        },
        deep: true
      }
    },

    methods: {
      ...mapMutations('events', ['RESET_EVENT_STATE']),
      ...mapMutations('storeevents', ['RESET_STOREEVENTS_STATE']),
      ...mapMutations('navbarevents', ['SET_NAV', 'RESET_NAVBAR_EVENT_STATE']),
      ...mapMutations('ppmp', ['RESET_PPMP_STATE']),
      ...mapMutations('login', ['RESET_LOGIN_STATE']),
      ...mapMutations('pr', ['RESET_PR_STATE']),
      ...mapMutations('procurements', ['RESET_PROCUREMENT_STATE']),

      getProfile() {
        if (this.loginUser.user){
          this.form = this.loginUser.user
        }
      },

      showNav () {
        if (this.nav === true) {
          this.SET_NAV(false)
        } else {
          this.SET_NAV(true)
        }
      },

      profileBtn() {
        this.goTo('/application/user')
        this.menu = false
      },

      homeBtn() {
        this.goTo('/application')
        this.menu = false
      },

      logout() {
        this.RESET_EVENT_STATE()
        this.RESET_STOREEVENTS_STATE()
        this.RESET_NAVBAR_EVENT_STATE()
        this.RESET_PPMP_STATE()
        this.RESET_LOGIN_STATE()
        this.RESET_PR_STATE()
        this.RESET_PROCUREMENT_STATE()
        localStorage.clear()

        this.goTo('/')
      }
    },

    mounted () {
      this.getProfile()
    }
  }
</script>