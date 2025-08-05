<template>
  <!-- <v-navigation-drawer
    v-model="navs" 
    app 
    class="navbar-bg scroll-y scroll" 
    style="background-color: #007437"
    light 
    :mini-variant.sync="mini" 
    stateless
    permanent
    expand-on-hover
  >  -->
  <v-navigation-drawer
    v-model="navs" 
    app 
    class="navbar-bg scrollNav" 
    style="background-color: #006832"
    light
    permanent
    :mini-variant.sync="mini" 
  >
  <div
    style="background-image: url(http://64.225.44.196/storage/settings/March2020/H9zB8SJ70sp3XJf3Pjgz.jpg);
    background-size: cover; background-position: 0px;z-index: 9;
    position: relative;"
  >
    <!-- <v-list-item class="pa-2" style="background-color: #004c78">
      <v-list-item-avatar>
        <v-img :src="imgs.dohLogo"></v-img>
      </v-list-item-avatar>
      <v-list-item-title style="color:white; font-size: 18px; font-weight: 300">E-FIINNG SYSTEM</v-list-item-title>
    </v-list-item> -->

    <v-list-item class="pa-2" style="background-color: #024723c9">
        <v-list-item-avatar>
          <v-img :src="imgs.emptyImg"></v-img>
        </v-list-item-avatar>
        <v-list-item-content>
          <v-list-item-title style="color:white; font-size: 18px; font-weight: 300; ">{{ this.form.department ? this.form.department.abbreviation : '' }} {{ this.form.role ? this.form.role.display_name : '' }}</v-list-item-title>
          <v-list-item-title style="color:white; font-size: 18px; font-weight: 300; ">{{ this.form.roles ? this.form.roles[0] ? this.form.roles[0].display_name : '' : '' }}</v-list-item-title>
        </v-list-item-content>
        <v-btn
          icon
          color="white"
          @click.stop="mini = !mini"
        >
          <v-icon>dehaze</v-icon>
        </v-btn>
    </v-list-item>
  </div>


       <!-- <v-list-item class="px-2">
        <v-list-item-avatar>
          <v-img :src="imgs.dohLogo"></v-img>
        </v-list-item-avatar>

        <v-list-item-title>John Leider</v-list-item-title>

        <v-btn
          icon
          @click.stop="mini = !mini"
        >
          <v-icon>mdi-chevron-left</v-icon>
        </v-btn>
      </v-list-item> -->
    <!-- </v-list> -->

    <v-list
    dense
    nav
    v-for="item in items"
    :key="item.title"
  >
    <v-list-item
      :key="item.title"
      link
      @click="send(item.href)"
    >
      <v-list-item-icon>
        <v-icon style="color:white;">{{ item.icon }}</v-icon>
      </v-list-item-icon>

      <v-list-item-content>
        <v-list-item-title style="color:white;">{{ item.title }}</v-list-item-title>
      </v-list-item-content>
      
    </v-list-item>
  </v-list>
    

  </v-navigation-drawer>
</template>

<script>
  import Global from '~/plugins/mixins/global'
  import Imagepath from '~/plugins/mixins/imagepath'
  import { mapMutations, mapGetters, mapActions } from 'vuex'

  export default {
    data: () => ({
      mini: true,
      navs: true,
      form: {},
      show1: false,
      show2: false,
      roles: [],
      items: [],  
      userRoles: [],
        right: null,
    }),
    props: {
    //  items: Array,
      preventive: Array,
      preventiveText: String,
      users: Object,
      choices: Array
    },


  
    mixins: [Global, Imagepath],

    computed: {
      ...mapGetters('navbarevents', ['nav', 'navbarLists']),
      ...mapGetters('login', ['loginUser']),
      ...mapGetters('login', ['loginData']),

      customHeight () {
        switch (this.$vuetify.breakpoint.name) {
          case 'xs':
            return 'customHeightMD'
          case 'sm':
            return 'customHeightMD'
          case 'md':
            return 'customHeightMD'
          default:
            return 'customHeightLG'
        }
      }
      // isPersistent () {
      //   if (this.$vuetify.breakpoint.mdAndUp) return true
      //   return false
      // },
      // isTemporary () {
      //   if (this.$vuetify.breakpoint.smAndDown) return true
      //   return false
      // },
      // isAbsolute () {
      //   if (this.$vuetify.breakpoint.smAndDown) return true
      //   return false
      // },
      // zindexstyle () {
      //   if (this.$vuetify.breakpoint.smAndDown) {
      //     return 'z-index: 200'
      //   } else {
      //     return 'z-index: 0'
      //   }
      // }
    },

    watch: {
      // 'nav': {
      //   handler () {
      //     this.getNavs()
      //   },
      //   deep: false
      // },
      'navs': {
        handler(){
          // if(this.navs === false){
          //   this.SET_NAV(true)
          // }else {
          //   this.SET_NAV(false)
          // }
        },
        deep: true
      },
      // 'loginUser': {
      //   handler() {
      //     this.getRoleDisplay()
      //   },
      //   deep: true
      // }
    },

    methods: {
      ...mapActions('roles', ['FETCH_ROLES_DATA']),
      ...mapActions('userRoles', ['FETCH_USER_ROLES_DATA']),
      ...mapMutations('login', ['SET_LOGIN_DATA']),
      // ...mapMutations('navbarevents', ['SET_NAV']),
      // hide () {
      //   this.SET_NAV(false)
      // },
      // active (payload) {
      //   if (this.$nuxt._route.fullPath === payload.goTo) {
      //     return 'active-route'
      //   } else {
      //     return ''
      //   }
      // },
      // getNavs() {
      //   // this.navs = this.nav
      // },
      // getRoleDisplay () {
      //   if(this.loginUser.user){
      //     this.form = this.loginUser.user
      //   }
      // },
      // test(){
      //   this.items.push(
      //             { title: 'Roles', icon: 'mdi-account-key', href: '/roles'},
      //             { title: 'User Roles', icon: 'mdi-account-lock-open', href: '/userRoles'},
      //             { title: 'Position', icon: 'mdi-account-check', href: '/position'},
      //             { title: 'Categories', icon: 'mdi-shape', href: '/categoriesRevision'},
      //             { title: 'Users Revision', icon: 'mdi-account-group', href: '/userRevision'},
      //             { title: 'PPMP Revision', icon: 'mdi-book-account', href: '/ppmpRevision'},
      //             { title: 'Procurement Revision', icon: 'mdi-store-edit', href: '/procurementRevision'},
      //             { title: 'Officers', icon: 'mdi-chair-rolling', href: '/officers'},
      //             { title: 'User Positions', icon: 'mdi-office-building-cog-outline', href: '/userPositions'},
      //             )
      //             this.items.sort(function(a,b){
      //                 const titleA = a.title.toUpperCase(); // ignore upper and lowercase
      //                 const titleB = b.title.toUpperCase(); // ignore upper and lowercase
      //                 if (titleA < titleB) {
      //                   return -1;
      //                 }
      //                 if (titleA > titleB) {
      //                   return 1;
      //                 }
      //                 // names must be equal
      //                 return 0;
      //             })
      // },
      AssignNavigation(){

        let payload = {
            search: null,
            skip: null,
            take: null,
            sortBy: null,
            sortOrder: null,
        }

        this.FETCH_ROLES_DATA(payload).then(data =>{
          this.roles = data.data.body
          this.SET_LOGIN_DATA(this.roles)

          this.FETCH_USER_ROLES_DATA(payload).then(data =>{
          this.userRoles = data.data.body
          

          for(let i = 0; i < this.loginData.length; i++){
            for(let j = 0; j < this.loginUser.roles.length; j++){
              if(this.loginData[i].role === this.loginUser.roles[j].role){
                if(this.loginData[i].role === "Admin" && this.loginUser.roles[j].role === "Admin"){
                  this.items.push(
                  { title: 'Roles', icon: 'mdi-account-key', href: '/roles'},
                  { title: 'User Roles', icon: 'mdi-account-lock-open', href: '/userRoles'},
                  { title: 'Position', icon: 'mdi-account-check', href: '/position'},
                  { title: 'Categories', icon: 'mdi-shape', href: '/categoriesRevision'},
                  { title: 'Users Revision', icon: 'mdi-account-group', href: '/userRevision'},
                  { title: 'PPMP Revision', icon: 'mdi-book-account', href: '/ppmpRevision'},
                  { title: 'Procurement Revision', icon: 'mdi-store-edit', href: '/procurementRevision'},
                  { title: 'Officers', icon: 'mdi-chair-rolling', href: '/officers'},
                  { title: 'User Positions', icon: 'mdi-office-building-cog-outline', href: '/userPositions'},
                  )
                  this.items.sort(function(a,b){
                      const titleA = a.title.toUpperCase(); // ignore upper and lowercase
                      const titleB = b.title.toUpperCase(); // ignore upper and lowercase
                      if (titleA < titleB) {
                        return -1;
                      }
                      if (titleA > titleB) {
                        return 1;
                      }
                      // names must be equal
                      return 0;
                  })
                }
                if(this.loginData[i].role === "Client" && this.loginUser.roles[j].role === "Client"){
                  this.items.push(
                  { title: 'PPMP Revision', icon: 'mdi-book-account', href: '/ppmpRevision'},
                  { title: 'Procurement Revision', icon: 'mdi-store-edit', href: '/procurementRevision'},
                  )
                  this.items.sort(function(a,b){
                      const titleA = a.title.toUpperCase(); // ignore upper and lowercase
                      const titleB = b.title.toUpperCase(); // ignore upper and lowercase
                      if (titleA < titleB) {
                        return -1;
                      }
                      if (titleA > titleB) {
                        return 1;
                      }
                      // names must be equal
                      return 0;
                  })
                }
                else {
                  
                }
              }
            }
          }


        })

          



        })





      },
      send(item) {
        this.goTo('/application'+item)
      }
    },

    mounted () {
      // this.getRoleDisplay()
      this.AssignNavigation()
      // this.test()
      // this.items.push(
      //         { title: 'Position', icon: 'mdi-account-check', href: '/position'},
      //         { title: 'Categories', icon: 'mdi-shape', href: '/categoriesRevision'},
      //         { title: 'End User', icon: 'mdi-account-switch', href: '/enduser'},
      //         { title: 'Users Revision', icon: 'mdi-account-group', href: '/userRevision'},
      //         { title: 'PPMP Revision', icon: 'mdi-book-account', href: '/ppmpRevision'},
      //         { title: 'Roles', icon: 'mdi-account-key', href: '/roles'},
      //         { title: 'User Roles', icon: 'mdi-account-lock-open', href: '/userRoles'},
      //     )

    }
  }
</script>
<style lang="stylus">
  .customHeightMD
    height: 70vh !important
  .customHeightLRG
    height: 85vh !important
</style>