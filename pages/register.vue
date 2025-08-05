<template>
  <v-container fluid fill-height class="auth-background">
    <v-row align="center" justify="center" no-gutters>
      <v-col cols="12" sm="8" md="6" lg="4" xl="4">
        <v-card 
          class="auth-card elevation-12" 
          rounded="lg"
        >
          <!-- Header Section -->
          <v-card-title class="auth-header-compact">
            <div class="text-center w-100">
              <v-avatar size="60" class="mb-3 elevation-3">
                <v-icon size="30" color="white">mdi-account-plus</v-icon>
              </v-avatar>
              <h2 class="headline font-weight-light mb-1">Create Account</h2>
              <p class="body-2 text--secondary mb-0">Join us today</p>
            </div>
          </v-card-title>
          
          <v-card-text class="auth-form-section-compact">
            <v-form ref="form" v-model="valid" @submit.prevent="register">
              <v-text-field
                v-model="form.name"
                label="Full Name"
                :rules="[rules.required]"
                prepend-inner-icon="mdi-account"
                outlined
                dense
                class="mb-2"
                required
              ></v-text-field>
              
              <v-text-field
                v-model="form.email"
                label="Email Address"
                type="email"
                :rules="[rules.required, rules.email]"
                prepend-inner-icon="mdi-email"
                outlined
                dense
                class="mb-2"
                required
              ></v-text-field>
              
              <v-text-field
                v-model="form.password"
                label="Password"
                :type="showPassword ? 'text' : 'password'"
                :rules="[rules.required, rules.minLength]"
                prepend-inner-icon="mdi-lock"
                :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                @click:append="showPassword = !showPassword"
                outlined
                dense
                class="mb-2"
                hint="At least 6 characters"
                required
              ></v-text-field>
              
              <v-text-field
                v-model="form.confirmPassword"
                label="Confirm Password"
                :type="showConfirmPassword ? 'text' : 'password'"
                :rules="[rules.required, rules.passwordMatch]"
                prepend-inner-icon="mdi-lock-check"
                :append-icon="showConfirmPassword ? 'mdi-eye' : 'mdi-eye-off'"
                @click:append="showConfirmPassword = !showConfirmPassword"
                outlined
                dense
                class="mb-3"
                required
              ></v-text-field>
              
              <v-checkbox
                v-model="acceptTerms"
                color="primary"
                dense
                class="mb-3 mt-0"
                :rules="[rules.acceptTerms]"
                hide-details
              >
                <template v-slot:label>
                  <span class="body-2 text--secondary">
                    I agree to the 
                    <a href="#" class="primary--text text-decoration-none">Terms</a>
                    and 
                    <a href="#" class="primary--text text-decoration-none">Privacy Policy</a>
                  </span>
                </template>
              </v-checkbox>
              
              <v-btn
                color="primary"
                block
                large
                rounded
                :disabled="!valid"
                :loading="loading"
                @click="register"
                class="auth-submit-btn mt-2"
              >
                <v-icon left>mdi-account-plus</v-icon>
                Create Account
              </v-btn>
            </v-form>
          </v-card-text>
          
          <v-divider></v-divider>
          
          <v-card-actions class="auth-footer-compact">
            <div class="text-center w-100">
              <span class="body-2 text--secondary">Already have an account?</span>
              <v-btn 
                text 
                color="primary" 
                small
                @click="navigateToLogin"
                class="ml-1"
              >
                Sign In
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
  name: 'RegisterPage',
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
      showConfirmPassword: false,
      acceptTerms: false,
      form: {
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
      },
      rules: {
        required: value => !!value || 'Required.',
        email: value => /.+@.+\..+/.test(value) || 'E-mail must be valid.',
        minLength: value => value.length >= 6 || 'Password must be at least 6 characters.',
        passwordMatch: value => value === this.form.password || 'Passwords do not match.',
        acceptTerms: value => value || 'You must accept the terms and conditions.'
      }
    }
  },
  
  methods: {
    async register() {
      if (!this.$refs.form.validate()) return
      
      this.loading = true
      try {
        await this.$store.dispatch('login/register', {
          name: this.form.name,
          email: this.form.email,
          password: this.form.password
        })
        this.$swal({
          icon: 'success',
          title: 'Account Created!',
          text: 'Your account has been created successfully. Please login.',
          confirmButtonText: 'Go to Login'
        })
        this.$nuxt.$loading.start()
        this.$router.push('/login')
      } catch (error) {
        this.$swal({
          icon: 'error',
          title: 'Registration Failed',
          text: 'Failed to create account. Please try again.',
          confirmButtonText: 'Try Again'
        })
      } finally {
        this.loading = false
      }
    },
    
    navigateToLogin() {
      this.$nuxt.$loading.start()
      this.$router.push('/login')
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
  max-height: 95vh;
  overflow-y: auto;
}

.auth-header-compact {
  padding: 20px 24px 12px;
  background: transparent;
}

.auth-form-section-compact {
  padding: 12px 24px;
}

.auth-footer-compact {
  padding: 12px 24px 16px;
}

.auth-submit-btn {
  height: 44px !important;
  font-weight: 600;
  letter-spacing: 0.5px;
}

.w-100 {
  width: 100%;
}

/* Ensure form fields are more compact */
:deep(.v-text-field.v-text-field--outlined.v-input--dense .v-input__control) {
  min-height: 40px;
}

:deep(.v-text-field.v-text-field--outlined.v-input--dense .v-input__slot) {
  min-height: 40px;
}

/* Responsive adjustments */
@media (max-height: 700px) {
  .auth-header-compact {
    padding: 16px 24px 8px;
  }
  
  .auth-form-section-compact {
    padding: 8px 24px;
  }
  
  .auth-footer-compact {
    padding: 8px 24px 12px;
  }
  
  .mb-2 {
    margin-bottom: 8px !important;
  }
  
  .mb-3 {
    margin-bottom: 12px !important;
  }
}
</style>
