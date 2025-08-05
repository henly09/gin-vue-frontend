import moment from 'moment'
import Vue from 'vue'

Vue.filter('monthdayyear', date => moment(date).local().format('MMMM D, YYYY'))

Vue.filter('monthyear', date => moment(date).local().format('MMMM YYYY'))

Vue.filter('monthday', date => moment(date).local().format('MMM Do'))

Vue.filter('datetime', date => moment(date).local().format('MMMM D, YYYY HH:mm A'))

Vue.filter('comma', number => Number.parseFloat(number).toFixed(0).split('.')[0].replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,'))

Vue.filter('capitalfirst', string => _.startCase(_.lowerCase(string)))

Vue.filter('decimalcomma', number => Number.parseFloat(number).toFixed(0).split('.')[0].replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,') + (Number.parseFloat(number).toFixed(2).split('.')[1] ? '.' + Number.parseFloat(number).toFixed(2).split('.')[1] : ''))

Vue.filter('commaarray', string => [...new Set(string)].join(', '))