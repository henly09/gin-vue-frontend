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
                <v-icon size="40" color="white">mdi-lock-reset</v-icon>
              </v-avatar>
              <h2 class="display-1 font-weight-light mb-2">Reset Password</h2>
              <p class="subtitle-1 text--secondary mb-0">Enter your email to receive reset instructions</p>
            </div>
          </v-card-title>
          
          <v-card-text class="auth-form-section">
            <v-form ref="form" v-model="valid" @submit.prevent="resetPassword">
              <v-text-field
                v-model="form.email"
                label="Email Address"
                type="email"
                :rules="[rules.required, rules.email]"
                prepend-inner-icon="mdi-email"
                outlined
                rounded
                class="mb-4"
                hint="We'll send you a reset link"
                persistent-hint
                required
              ></v-text-field>
              
              <v-btn
                color="primary"
                block
                large
                rounded
                :disabled="!valid"
                :loading="loading"
                @click="resetPassword"
                class="auth-submit-btn"
              >
                <v-icon left>mdi-send</v-icon>
                Send Reset Link
              </v-btn>
            </v-form>
          </v-card-text>
          
          <v-divider></v-divider>
          
          <v-card-actions class="auth-footer">
            <div class="text-center w-100">
              <span class="text--secondary">Remember your password?</span>
              <v-btn 
                text 
                color="primary" 
                @click="$router.push('/login')"
                class="ml-1"
              >
                Back to Login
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
  name: 'ForgotPasswordPage',
  layout: 'default',
  
  data() {
    return {
      valid: false,
      loading: false,
      form: {
        email: ''
      },
      rules: {
        required: value => !!value || 'Required.',
        email: value => /.+@.+\..+/.test(value) || 'E-mail must be valid.'
      }
    }
  },
  
  methods: {
    async resetPassword() {
      if (!this.$refs.form.validate()) return
      
      this.loading = true
      try {
        // TODO: Implement forgot password API call
        // await this.$store.dispatch('auth/forgotPassword', this.form.email)
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000))
        
        this.$swal({
          icon: 'success',
          title: 'Reset Link Sent!',
          text: `Password reset instructions have been sent to ${this.form.email}`,
          confirmButtonText: 'Back to Login'
        }).then(() => {
          this.$router.push('/login')
        })
      } catch (error) {
        this.$swal({
          icon: 'error',
          title: 'Error',
          text: 'Failed to send reset link. Please try again.',
          confirmButtonText: 'Try Again'
        })
      } finally {
        this.loading = false
      }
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
