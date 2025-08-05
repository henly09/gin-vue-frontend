import Vue from 'vue'
import VueSweetAlert2 from 'vue-sweetalert2'

// Import SweetAlert2 CSS
import 'sweetalert2/dist/sweetalert2.min.css'

const options = {
  confirmButtonColor: '#41b882',
  cancelButtonColor: '#ff7674'
}

Vue.use(VueSweetAlert2, options)
