import { createRouter, createWebHistory } from 'vue-router'
import Operation from '../components/Page/Operation.vue'
import Monitor from '../components/Page/Monitor.vue'
import Precision from '../components/Page/Precision.vue'
import Alarm from '../components/Page/Alarm.vue'

// 使用懒加载
// const Operation = () => import('../components/Page/Operation.vue');
// const Monitor = () => import('../components/Page/Monitor.vue');
// const Precision = () => import('../components/Page/Precision.vue');
// const Alarm = () => import('../components/Page/Alarm.vue');


const routes = [
  {
    path:'/',
    name:'Operation',
    redirect:'/operation'
  },
  {
    path:'/operation',
    name:'Operation',
    component:Operation,
  },
  {
      path: "/monitor",
      name: "Monitor",
      component: Monitor,
  },
  {
      path: "/precision",
      name: "Precision",
      component: Precision,
  },
  {
      path: "/alarm",
      name: "Alarm",
      component: Alarm,
  }
];
// history: createWebHistory(process.env.BASE_URL),
const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router

