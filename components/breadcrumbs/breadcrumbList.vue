<template>
  <v-layout align-center>
    <!-- <v-btn v-if="this.nav == false" icon @click='clickable'>
      <v-icon
        >chevron_left
      </v-icon>
    </v-btn>
    <v-btn v-else icon @click='clickable'>
      <v-icon
        >dehaze
      </v-icon>
    </v-btn> -->
    
    <!-- <v-breadcrumbs>
      <h1 ref="skipLink" @focus="true" style="font-family: 'Poppins'!important;"  class="title font-weight-bold">{{dynamicToolbarName}}</h1>
    </v-breadcrumbs> -->
    <v-breadcrumbs style="cursor: pointer" :items="items" divider=">">
      <template v-slot:item="{ item }">
        <v-breadcrumbs-item
          light
          @click="goTo(`${item.route}`)"
        >
          <span v-if="items[items.length -1].route == item.route " style="font-size: 14px; font-weight: 600">
            {{ item.name }}
          </span>
          <span v-else style="font-size: 14px; color: #9f9f9f">
            {{ item.name }}
          </span>
        </v-breadcrumbs-item>
      </template>
      <template v-slot:divider>
        <v-icon size="20">mdi-chevron-right</v-icon>
      </template>
    </v-breadcrumbs>
  </v-layout>
  
</template>
<script>
import Global from '~/plugins/mixins/global'
import { mapGetters, mapMutations } from 'vuex'

export default {
  mixins: [Global],
  data: () => ({
    items: []
  }),
  computed: {
    ...mapGetters('storeevents', ['dynamicToolbarName']),
    ...mapGetters('navbarevents', ['nav'])
  },
  
  watch: { 
    dynamicToolbarName: {
      handler() {
        this.getBreadcrumbs()
      },
      deep: true
    }
  },
  methods: {
    ...mapMutations('navbarevents', ['SET_NAV']),
    getBreadcrumbs() {
      if(this.dynamicToolbarName) {
        this.items = this.dynamicToolbarName
      }
    },
    clickable () {
      if(this.nav === false){
        this.SET_NAV(true)

      }else {
        this.SET_NAV(false)
      }
    },
  },
  mounted () {
      this.getBreadcrumbs()
      
    }
}
</script>
