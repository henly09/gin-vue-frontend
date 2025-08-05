<template>
  <div v-if="loading" class="loading-overlay">
    <div class="loading-container">
      <div class="loading-spinner">
        <v-progress-circular
          :size="60"
          :width="4"
          color="primary"
          indeterminate
        ></v-progress-circular>
      </div>
      <div class="loading-text">
        <h3 class="white--text font-weight-light">Loading...</h3>
        <p class="white--text opacity-80">Please wait while we load the page</p>
      </div>
    </div>
    
    <!-- Animated background elements -->
    <div class="loading-bg-elements">
      <div class="floating-circle circle-1"></div>
      <div class="floating-circle circle-2"></div>
      <div class="floating-circle circle-3"></div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PageLoading',
  data() {
    return {
      loading: false
    }
  },
  
  methods: {
    start() {
      this.loading = true
    },
    
    finish() {
      this.loading = false
    },
    
    fail() {
      this.loading = false
    }
  }
}
</script>

<style scoped>
.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  animation: fadeIn 0.3s ease-in-out;
}

.loading-container {
  text-align: center;
  position: relative;
  z-index: 2;
}

.loading-spinner {
  margin-bottom: 1rem;
  animation: pulse 2s ease-in-out infinite;
}

.loading-text h3 {
  margin-bottom: 0.5rem;
  animation: slideUp 0.6s ease-out 0.2s both;
}

.loading-text p {
  animation: slideUp 0.6s ease-out 0.4s both;
}

.opacity-80 {
  opacity: 0.8;
}

/* Background animated elements */
.loading-bg-elements {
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

/* Animations */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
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
</style>
