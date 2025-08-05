<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <v-card>
          <v-card-title>
            Products Management
            <v-spacer></v-spacer>
            <v-btn color="primary" @click="openCreateDialog">
              <v-icon left>mdi-plus</v-icon>
              Add Product
            </v-btn>
          </v-card-title>
          
          <v-card-text>
            <v-data-table
              :headers="headers"
              :items="products"
              :loading="loading"
              class="elevation-1"
            >
              <template v-slot:item.price="{ item }">
                ${{ item.price.toFixed(2) }}
              </template>
              
              <template v-slot:item.actions="{ item }">
                <v-icon small class="mr-2" @click="editProduct(item)">
                  mdi-pencil
                </v-icon>
                <v-icon small @click="deleteProduct(item)">
                  mdi-delete
                </v-icon>
              </template>
            </v-data-table>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Create/Edit Dialog -->
    <v-dialog v-model="dialog" max-width="600px">
      <v-card>
        <v-card-title>
          {{ editMode ? 'Edit Product' : 'Create Product' }}
        </v-card-title>
        
        <v-card-text>
          <v-form ref="form" v-model="valid">
            <v-text-field
              v-model="form.name"
              label="Product Name"
              :rules="[rules.required]"
              required
            ></v-text-field>
            
            <v-textarea
              v-model="form.description"
              label="Description"
              rows="3"
            ></v-textarea>
            
            <v-text-field
              v-model="form.price"
              label="Price"
              type="number"
              step="0.01"
              :rules="[rules.required, rules.price]"
              required
            ></v-text-field>
            
            <v-text-field
              v-model="form.stock"
              label="Stock"
              type="number"
              :rules="[rules.stock]"
            ></v-text-field>
          </v-form>
        </v-card-text>
        
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="grey darken-1" text @click="closeDialog">
            Cancel
          </v-btn>
          <v-btn 
            color="primary" 
            @click="saveProduct"
            :disabled="!valid"
            :loading="saving"
          >
            {{ editMode ? 'Update' : 'Create' }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script>
export default {
  name: 'ProductsList',
  data() {
    return {
      products: [],
      loading: false,
      dialog: false,
      editMode: false,
      saving: false,
      valid: false,
      form: {
        id: null,
        name: '',
        description: '',
        price: 0,
        stock: 0
      },
      headers: [
        { text: 'Name', value: 'name' },
        { text: 'Description', value: 'description' },
        { text: 'Price', value: 'price' },
        { text: 'Stock', value: 'stock' },
        { text: 'Actions', value: 'actions', sortable: false }
      ],
      rules: {
        required: value => !!value || 'Required.',
        price: value => value >= 0 || 'Price must be positive',
        stock: value => value >= 0 || 'Stock must be positive'
      }
    }
  },
  
  mounted() {
    this.fetchProducts()
  },
  
  methods: {
    async fetchProducts() {
      this.loading = true
      try {
        const response = await this.$store.dispatch('products/getProducts')
        this.products = response.data.products || []
      } catch (error) {
        this.$swal('Error', 'Failed to fetch products', 'error')
      } finally {
        this.loading = false
      }
    },
    
    openCreateDialog() {
      this.editMode = false
      this.resetForm()
      this.dialog = true
    },
    
    editProduct(product) {
      this.editMode = true
      this.form = { ...product }
      this.dialog = true
    },
    
    async saveProduct() {
      if (!this.$refs.form.validate()) return
      
      this.saving = true
      try {
        if (this.editMode) {
          await this.$store.dispatch('products/updateProduct', {
            id: this.form.id,
            data: this.form
          })
          this.$swal('Success', 'Product updated successfully', 'success')
        } else {
          await this.$store.dispatch('products/createProduct', this.form)
          this.$swal('Success', 'Product created successfully', 'success')
        }
        
        this.closeDialog()
        this.fetchProducts()
      } catch (error) {
        this.$swal('Error', 'Failed to save product', 'error')
      } finally {
        this.saving = false
      }
    },
    
    async deleteProduct(product) {
      const result = await this.$swal({
        title: 'Are you sure?',
        text: `Delete product "${product.name}"?`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Yes, delete it!'
      })
      
      if (result.isConfirmed) {
        try {
          await this.$store.dispatch('products/deleteProduct', product.id)
          this.$swal('Deleted!', 'Product has been deleted.', 'success')
          this.fetchProducts()
        } catch (error) {
          this.$swal('Error', 'Failed to delete product', 'error')
        }
      }
    },
    
    closeDialog() {
      this.dialog = false
      this.resetForm()
    },
    
    resetForm() {
      this.form = {
        id: null,
        name: '',
        description: '',
        price: 0,
        stock: 0
      }
      if (this.$refs.form) {
        this.$refs.form.resetValidation()
      }
    }
  }
}
</script>
