<template>
  <v-container fluid fill-height class="auth-background">
    <v-row align="center" justify="center" no-gutters>
      <v-col cols="12" sm="8" md="5" lg="4" xl="3">
        <v-card 
          class="auth-card elevation-12" 
          rounded="lg"
        >
          <!-- Header Section -->
          <v-card-title class="auth-header">
            <div class="text-center w-100">
              <v-avatar size="80" class="mb-4 elevation-3">
                <v-icon size="40" color="white">mdi-account-circle</v-icon>
              </v-avatar>
              <h2 class="display-1 font-weight-light mb-2">Welcome Back</h2>
              <p class="subtitle-1 text--secondary mb-0">Sign in to your account</p>
            </div>
          </v-card-title>
          
          <v-card-text class="auth-form-section">
            <v-form ref="form" v-model="valid" @submit.prevent="login">
              <v-text-field
                v-model="form.email"
                label="Email Address"
                type="email"
                :rules="[rules.required, rules.email]"
                prepend-inner-icon="mdi-email"
                outlined
                rounded
                class="mb-3"
                required
              ></v-text-field>
              
              <v-text-field
                v-model="form.password"
                label="Password"
                :type="showPassword ? 'text' : 'password'"
                :rules="[rules.required]"
                prepend-inner-icon="mdi-lock"
                :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                @click:append="showPassword = !showPassword"
                outlined
                rounded
                class="mb-4"
                required
              ></v-text-field>
              
              <div class="d-flex justify-space-between align-center mb-4">
                <v-checkbox
                  v-model="rememberMe"
                  label="Remember me"
                  color="primary"
                  dense
                  hide-details
                ></v-checkbox>
                <v-btn 
                  text 
                  color="primary" 
                  small
                  @click="$router.push('/forgot-password')"
                >
                  Forgot Password?
                </v-btn>
              </div>
              
              <v-btn
                color="primary"
                block
                large
                rounded
                :disabled="!valid"
                :loading="loading"
                @click="login"
                class="auth-submit-btn"
              >
                <v-icon left>mdi-login</v-icon>
                Sign In
              </v-btn>
            </v-form>
          </v-card-text>
          
          <v-divider></v-divider>
          
          <v-card-actions class="auth-footer">
            <div class="text-center w-100">
              <span class="text--secondary">Don't have an account?</span>
              <v-btn 
                text 
                color="primary" 
                @click="navigateToRegister"
                class="ml-1"
              >
                Sign Up
              </v-btn>
            </div>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  name: 'LoginPage',
  layout: 'default',
  
  mounted() {
    // Finish loading if coming from navigation
    this.$nuxt.$loading.finish()
  },
  
  data() {
    return {
      valid: false,
      loading: false,
      showPassword: false,
      rememberMe: false,
      form: {
        email: '',
        password: ''
      },
      rules: {
        required: value => !!value || 'Required.',
        email: value => /.+@.+\..+/.test(value) || 'E-mail must be valid.'
      }
    }
  },
  
  methods: {
    async login() {
      if (!this.$refs.form.validate()) return
      
      this.loading = true
      try {
        await this.$store.dispatch('login/login', this.form)
        this.$swal({
          icon: 'success',
          title: 'Welcome!',
          text: 'Logged in successfully',
          timer: 2000,
          timerProgressBar: true
        })
        this.$nuxt.$loading.start()
        this.$router.push('/dashboard')
      } catch (error) {
        this.$swal({
          icon: 'error',
          title: 'Login Failed',
          text: 'Invalid email or password',
          confirmButtonText: 'Try Again'
        })
      } finally {
        this.loading = false
      }
    },
    
    navigateToRegister() {
      this.$nuxt.$loading.start()
      this.$router.push('/register')
    }
  }
}
</script>

<style scoped>
.auth-background {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

.auth-card {
  backdrop-filter: blur(10px);
  background: rgba(255, 255, 255, 0.95) !important;
}

.auth-header {
  padding: 32px 24px 16px;
  background: transparent;
}

.auth-form-section {
  padding: 16px 32px;
}

.auth-footer {
  padding: 16px 32px 24px;
}

.auth-submit-btn {
  height: 48px !important;
  font-weight: 600;
  letter-spacing: 0.5px;
}

.w-100 {
  width: 100%;
}
</style>
