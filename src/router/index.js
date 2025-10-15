import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import UsersView from '../views/UsersView.vue'
import ProfileView from '../views/ProfileView.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: HomeView,
    },
    {
      path: '/users',
      component: UsersView
    },
    {
      path: '/login',
      component: LoginView
    },
    {
      path: '/profile/:id?',
      component: ProfileView,
      props: (route) => ({
        id: route.params.id
      })
    },
  ],
})

const isAuth = true

router.beforeEach((to, from, next) => {
  if (to.fullPath === '/about' && !isAuth){
    next('/')
  } else {
    next()
  }
})


export default router
