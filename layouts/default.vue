<template>
  <v-app>
    <v-navigation-drawer
      v-if="$store.getters['login/isAuthenticated']"
      v-model="drawer"
      :mini-variant="miniVariant"
      fixed
      app
    >
      <v-list>
        <v-list-item
          v-for="(item, i) in items"
          :key="i"
          :to="item.to"
          router
          exact
        >
          <v-list-item-action>
            <v-icon>{{ item.icon }}</v-icon>
          </v-list-item-action>
          <v-list-item-content>
            <v-list-item-title v-text="item.title" />
          </v-list-item-content>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>
    
    <v-app-bar
      v-if="$store.getters['login/isAuthenticated']"
      fixed
      app
    >
      <v-app-bar-nav-icon @click.stop="drawer = !drawer" />
      <v-btn icon @click.stop="miniVariant = !miniVariant">
        <v-icon>mdi-{{ `chevron-${miniVariant ? 'right' : 'left'}` }}</v-icon>
      </v-btn>
      
      <v-toolbar-title v-text="title" />
      
      <v-spacer />
      
      <v-menu offset-y>
        <template v-slot:activator="{ on, attrs }">
          <v-btn icon v-bind="attrs" v-on="on">
            <v-icon>mdi-account</v-icon>
          </v-btn>
        </template>
        <v-list>
          <v-list-item>
            <v-list-item-content>
              <v-list-item-title>{{ $store.getters['login/user'].name || 'User' }}</v-list-item-title>
              <v-list-item-subtitle>{{ $store.getters['login/user'].email || 'user@example.com' }}</v-list-item-subtitle>
            </v-list-item-content>
          </v-list-item>
          <v-divider />
          <v-list-item @click="logout">
            <v-list-item-action>
              <v-icon>mdi-logout</v-icon>
            </v-list-item-action>
            <v-list-item-content>
              <v-list-item-title>Logout</v-list-item-title>
            </v-list-item-content>
          </v-list-item>
        </v-list>
      </v-menu>
    </v-app-bar>
    
    <v-main>
      <nuxt />
    </v-main>
    
    <!-- <v-footer app>
      <span>&copy; {{ new Date().getFullYear() }} Admin Panel Boilerplate</span>
    </v-footer> -->
  </v-app>
</template>

<script>
export default {
  name: 'DefaultLayout',
  data() {
    return {
      drawer: false,
      items: [
        {
          icon: 'mdi-view-dashboard',
          title: 'Dashboard',
          to: '/dashboard'
        }
      ],
      miniVariant: false,
      title: 'Admin Panel'
    }
  },
  
  mounted() {
    // Initialize auth state from localStorage
    this.$store.dispatch('login/initAuth')
  },
  
  methods: {
    async logout() {
      try {
        await this.$store.dispatch('login/logout')
        this.$swal('Success', 'Logged out successfully', 'success')
        this.$router.push('/')
      } catch (error) {
        console.error('Logout error:', error)
        this.$router.push('/')
      }
    }
  }
}
</script>

<style> 
* { 
  text-transform: none !important; 
} 
</style>
