<template>
  <v-container fluid fill-height class="landing-background">
    <v-row align="center" justify="center" no-gutters>
      <v-col cols="12" sm="10" md="8" lg="6">
        <div class="text-center landing-content">
          <!-- Logo/Icon -->
          <v-avatar size="120" class="mb-6 elevation-8 landing-logo">
            <v-icon size="60" color="white">mdi-view-dashboard</v-icon>
          </v-avatar>
          
          <!-- Main Heading -->
          <h1 class="display-2 font-weight-light white--text mb-4">
            Admin Panel Boilerplate
          </h1>
          
          <!-- Subtitle -->
          <p class="headline font-weight-light white--text opacity-90 mb-6">
            A clean and modern admin panel built with Nuxt.js and Vuetify
          </p>
          
          <!-- Features -->
          <v-row justify="center" class="mb-8">
            <v-col cols="12" sm="4" v-for="feature in features" :key="feature.title">
              <div class="feature-item">
                <v-icon size="40" color="white" class="mb-2">{{ feature.icon }}</v-icon>
                <h3 class="subtitle-1 white--text font-weight-medium">{{ feature.title }}</h3>
                <p class="body-2 white--text opacity-80">{{ feature.description }}</p>
              </div>
            </v-col>
          </v-row>
          
          <!-- Action Buttons -->
          <div class="action-buttons">
            <v-btn 
              x-large 
              rounded
              color="white"
              class="primary--text mr-4 mb-4"
              @click="$router.push('/login')"
              elevation="4"
            >
              <v-icon left>mdi-login</v-icon>
              Get Started
            </v-btn>
            
            <v-btn 
              x-large 
              rounded
              outlined
              color="white"
              class="mb-4"
              @click="$router.push('/register')"
            >
              <v-icon left>mdi-account-plus</v-icon>
              Create Account
            </v-btn>
          </div>
          
          <!-- Bottom Info -->
          <div class="bottom-info mt-8">
            <p class="body-2 white--text opacity-70">
              Built with ❤️ using modern web technologies
            </p>
          </div>
        </div>
      </v-col>
    </v-row>
    
    <!-- Floating elements for visual appeal -->
    <div class="floating-elements">
      <div class="floating-circle circle-1"></div>
      <div class="floating-circle circle-2"></div>
      <div class="floating-circle circle-3"></div>
    </div>
  </v-container>
</template>

<script>
export default {
  name: 'IndexPage',
  
  data() {
    return {
      features: [
        {
          icon: 'mdi-security',
          title: 'Secure',
          description: 'JWT authentication and secure routes'
        },
        {
          icon: 'mdi-responsive',
          title: 'Responsive',
          description: 'Works perfectly on all devices'
        },
        {
          icon: 'mdi-rocket-launch',
          title: 'Fast',
          description: 'Built for performance and speed'
        }
      ]
    }
  }
}
</script>

<style scoped>
.landing-background {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  position: relative;
  overflow: hidden;
}

.landing-content {
  position: relative;
  z-index: 2;
  padding: 2rem;
}

.landing-logo {
  background: rgba(255, 255, 255, 0.2) !important;
  backdrop-filter: blur(10px);
  border: 2px solid rgba(255, 255, 255, 0.3);
}

.feature-item {
  padding: 1rem;
  text-align: center;
}

.action-buttons {
  margin: 2rem 0;
}

.bottom-info {
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  padding-top: 2rem;
}

.opacity-90 {
  opacity: 0.9;
}

.opacity-80 {
  opacity: 0.8;
}

.opacity-70 {
  opacity: 0.7;
}

/* Floating Elements */
.floating-elements {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

.floating-circle {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  animation: float 6s ease-in-out infinite;
}

.circle-1 {
  width: 80px;
  height: 80px;
  top: 20%;
  left: 10%;
  animation-delay: 0s;
}

.circle-2 {
  width: 120px;
  height: 120px;
  top: 60%;
  right: 15%;
  animation-delay: 2s;
}

.circle-3 {
  width: 60px;
  height: 60px;
  bottom: 20%;
  left: 20%;
  animation-delay: 4s;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
    opacity: 0.7;
  }
  50% {
    transform: translateY(-20px) rotate(180deg);
    opacity: 0.3;
  }
}

/* Responsive adjustments */
@media (max-width: 600px) {
  .landing-content {
    padding: 1rem;
  }
  
  .action-buttons .v-btn {
    display: block;
    width: 100%;
    margin: 0.5rem 0;
  }
  
  .action-buttons .mr-4 {
    margin-right: 0 !important;
  }
}
</style>
