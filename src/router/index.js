import Vue from 'vue'
import VueRouter from 'vue-router'
import Home from '../views/Home.vue'

Vue.use(VueRouter)

const routes = [
    {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/upcoming',
    name: 'Upcoming',
    component: () => import ('../views/movies/Upcoming.vue')
  },
  {
    path: '/nowplaying',
    name: 'NowPlaying',
    component: () => import('../views/movies/Nowplaying.vue')
  },
  {
    path: '/toprated',
    name: 'TopRated',
    component: () => import('../views/movies/TopRated.vue')
  },
  {
    path: '/popular',
    name: 'Popular',
    component: () => import('../views/movies/Popular.vue')
  },
  {
    path: '/detail-movie/:movieId',
    name: 'DetailMovie',
    component: () => import('../views/movies/DetailMovie.vue')
  },
]

const router = new VueRouter({
    mode: 'history',
    base: process.env.BASE_URL,
    routes
})

export default router