<template>
  <div class="dashboard-container">
    <!-- Welcome Header -->
    <v-row class="mb-6">
      <v-col cols="12">
        <v-card class="welcome-card gradient-primary" flat>
          <v-card-text class="pa-6">
            <v-row align="center">
              <v-col cols="12" md="8">
                <div class="welcome-content">
                  <h1 class="display-1 white--text font-weight-light mb-2">
                    Welcome back, {{ userName }}! 👋
                  </h1>
                  <p class="subtitle-1 white--text opacity-90 mb-0">
                    {{ welcomeMessage }}
                  </p>
                </div>
              </v-col>
              <v-col cols="12" md="4" class="text-right">
                <v-avatar size="80" class="elevation-3">
                  <v-icon size="40" color="primary">mdi-account-circle</v-icon>
                </v-avatar>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Stats Cards -->
    <v-row class="mb-6">
      <v-col cols="12" sm="6" md="3" v-for="stat in stats" :key="stat.title">
        <v-card class="stat-card" hover>
          <v-card-text class="pa-4">
            <v-row align="center" no-gutters>
              <v-col cols="8">
                <div class="stat-content">
                  <p class="text--secondary mb-1 caption font-weight-medium">{{ stat.title }}</p>
                  <h2 class="stat-value font-weight-bold">{{ stat.value }}</h2>
                  <div class="stat-change" :class="stat.changeClass">
                    <v-icon small>{{ stat.changeIcon }}</v-icon>
                    <span class="ml-1">{{ stat.change }}</span>
                  </div>
                </div>
              </v-col>
              <v-col cols="4" class="text-right">
                <v-avatar size="56" :color="stat.color" class="elevation-2">
                  <v-icon color="white" size="28">{{ stat.icon }}</v-icon>
                </v-avatar>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Main Content -->
    <v-row>
      <!-- Quick Actions -->
      <v-col cols="12" md="4">
        <v-card class="quick-actions-card" height="100%">
          <v-card-title class="card-title">
            <v-icon left>mdi-lightning-bolt</v-icon>
            Quick Actions
          </v-card-title>
          <v-card-text class="pa-4">
            <v-list class="transparent">
              <v-list-item 
                v-for="action in quickActions" 
                :key="action.title"
                @click="action.action"
                class="action-item"
                rounded
              >
                <v-list-item-avatar>
                  <v-avatar :color="action.color" size="40">
                    <v-icon color="white">{{ action.icon }}</v-icon>
                  </v-avatar>
                </v-list-item-avatar>
                <v-list-item-content>
                  <v-list-item-title class="font-weight-medium">{{ action.title }}</v-list-item-title>
                  <v-list-item-subtitle>{{ action.subtitle }}</v-list-item-subtitle>
                </v-list-item-content>
                <v-list-item-action>
                  <v-icon>mdi-chevron-right</v-icon>
                </v-list-item-action>
              </v-list-item>
            </v-list>
          </v-card-text>
        </v-card>
      </v-col>

      <!-- Recent Activity -->
      <v-col cols="12" md="8">
        <v-card class="activity-card">
          <v-card-title class="card-title">
            <v-icon left>mdi-history</v-icon>
            Recent Activity
            <v-spacer></v-spacer>
            <v-btn small text color="primary">View All</v-btn>
          </v-card-title>
          <v-card-text class="pa-0">
            <v-list class="transparent">
              <v-list-item 
                v-for="(activity, index) in recentActivity" 
                :key="index"
                class="activity-item"
              >
                <v-list-item-avatar>
                  <v-avatar :color="activity.color" size="36">
                    <v-icon color="white" size="18">{{ activity.icon }}</v-icon>
                  </v-avatar>
                </v-list-item-avatar>
                <v-list-item-content>
                  <v-list-item-title class="font-weight-medium">{{ activity.title }}</v-list-item-title>
                  <v-list-item-subtitle>{{ activity.subtitle }}</v-list-item-subtitle>
                </v-list-item-content>
                <v-list-item-action>
                  <v-list-item-action-text class="text--secondary">
                    {{ activity.time }}
                  </v-list-item-action-text>
                </v-list-item-action>
              </v-list-item>
            </v-list>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Products Section -->
    <v-row class="mt-6">
      <v-col cols="12">
          <v-card-text>
            <ProductsList />
          </v-card-text>
      </v-col>
    </v-row>
  </div>
</template>

<script>
import ProductsList from '~/components/admin/products/ProductsList.vue'

export default {
  name: 'DashboardPage',
  components: {
    ProductsList
  },
  
  middleware: 'auth',
  
  data() {
    return {
      totalProducts: 0,
      stats: [
        {
          title: 'Total Products',
          value: '0',
          change: '+12%',
          changeClass: 'success--text',
          changeIcon: 'mdi-trending-up',
          icon: 'mdi-package-variant',
          color: 'primary'
        },
        {
          title: 'Total Users',
          value: '1',
          change: '+5%',
          changeClass: 'success--text',
          changeIcon: 'mdi-trending-up',
          icon: 'mdi-account-group',
          color: 'success'
        },
        {
          title: 'Revenue',
          value: '$0',
          change: '+8%',
          changeClass: 'success--text',
          changeIcon: 'mdi-trending-up',
          icon: 'mdi-currency-usd',
          color: 'warning'
        },
        {
          title: 'Orders',
          value: '0',
          change: '+3%',
          changeClass: 'success--text',
          changeIcon: 'mdi-trending-up',
          icon: 'mdi-cart',
          color: 'info'
        }
      ],
      quickActions: [
        {
          title: 'Add Product',
          subtitle: 'Create a new product',
          icon: 'mdi-plus',
          color: 'primary',
          action: () => this.openProductDialog()
        },
        {
          title: 'View Analytics',
          subtitle: 'Check performance metrics',
          icon: 'mdi-chart-line',
          color: 'success',
          action: () => this.$router.push('/analytics')
        },
        {
          title: 'Manage Users',
          subtitle: 'User administration',
          icon: 'mdi-account-cog',
          color: 'warning',
          action: () => this.$router.push('/users')
        },
        {
          title: 'Settings',
          subtitle: 'System configuration',
          icon: 'mdi-cog',
          color: 'info',
          action: () => this.$router.push('/settings')
        }
      ],
      recentActivity: [
        {
          title: 'Welcome to Admin Panel',
          subtitle: 'You have successfully logged in',
          time: 'Just now',
          icon: 'mdi-login',
          color: 'success'
        },
        {
          title: 'System Initialized',
          subtitle: 'Dashboard loaded successfully',
          time: '1 min ago',
          icon: 'mdi-check-circle',
          color: 'primary'
        }
      ]
    }
  },
  
  computed: {
    userName() {
      return this.$store.getters['login/user']?.name || 'Admin'
    },
    welcomeMessage() {
      const hour = new Date().getHours()
      if (hour < 12) return 'Good morning! Ready to start your day?'
      if (hour < 18) return 'Good afternoon! Keep up the great work!'
      return 'Good evening! Time to wrap up the day!'
    }
  },
  
  async mounted() {
    try {
      const response = await this.$store.dispatch('products/getProducts')
      this.totalProducts = response.data.count || 0
      this.stats[0].value = this.totalProducts.toString()
    } catch (error) {
      console.error('Failed to load products:', error)
    }
  },
  
  methods: {
    openProductDialog() {
      // This method can be called by child components or trigger a modal
      this.$swal({
        icon: 'info',
        title: 'Add Product',
        text: 'Navigate to the products section below to add a new product.',
        confirmButtonText: 'Got it!'
      })
    }
  }
}
</script>

<style scoped>
.dashboard-container {
  padding: 24px;
}

.welcome-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
  border-radius: 16px !important;
}

.gradient-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
}

.stat-card {
  border-radius: 12px !important;
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-4px);
}

.stat-value {
  font-size: 1.75rem !important;
  line-height: 1.2;
}

.stat-change {
  display: flex;
  align-items: center;
  font-size: 0.875rem;
  font-weight: 500;
}

.quick-actions-card,
.activity-card,
.products-card {
  border-radius: 12px !important;
}

.card-title {
  background: rgba(0, 0, 0, 0.02);
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  font-weight: 600 !important;
}

.action-item {
  margin-bottom: 8px;
  border-radius: 8px !important;
  transition: all 0.2s ease;
}

.action-item:hover {
  background: rgba(0, 0, 0, 0.04) !important;
}

.activity-item {
  padding: 12px 16px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

.activity-item:last-child {
  border-bottom: none;
}

.welcome-content {
  padding: 8px 0;
}

.opacity-90 {
  opacity: 0.9;
}
</style>
