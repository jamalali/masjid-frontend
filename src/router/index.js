// Composables
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    component: () => import('@/layouts/Public.vue'),
    children: [
      {
        path: '',
        name: 'home',
        component: () => import('@/views/Home.vue'),
      },
      {
        path: 'register',
        name: 'register',
        component: () => import('@/views/Register.vue'),
      },
      {
        path: 'login',
        name: 'login',
        component: () => import('@/views/Login.vue'),
      }
    ],
  },
  {
    component: () => import('@/layouts/Protected.vue'),
    children: [
      {
        path: '/dashboard',
        name: 'dashboard',
        component: () => import('@/views/Dashboard.vue'),
      },
      {
        path: '/prayer-times',
        name: 'prayer-times',
        component: () => import('@/views/PrayerTimes/Index.vue'),
        children: [
          {
            path: 'all',
            name: 'prayer-times-all',
            component: () => import('@/views/PrayerTimes/All.vue')
          },
          {
            path: 'current',
            name: 'prayer-times-current',
            component: () => import('@/views/PrayerTimes/Current.vue')
          },
          {
            path: 'create',
            name: 'prayer-times-create',
            component: () => import('@/views/PrayerTimes/Create.vue')
          },
          {
            path: ':id',
            name: 'prayer-times-show',
            component: () => import('@/views/PrayerTimes/Show.vue')
          }
        ]
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
})

export default router
