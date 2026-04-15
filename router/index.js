import Vue from 'vue'
import Router from 'vue-router'
import UploadFile from '../components/uploadFile'

Vue.use(Router)

export default new Router({
  routes: [
    {
      path: '/uploadFile',
      name: 'UploadFile',
      component: UploadFile
    }
  ]
})
