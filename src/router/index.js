import { createRouter, createWebHashHistory } from "vue-router"


const router = createRouter({
    history: createWebHashHistory(),
    routes: [{
        path: '/',
        name: 'main',
        redirect: '/home',
        component: () => import('@/views/Main.vue'),
        children: [
            // {
            //     path: '/home',
            //     name: 'home',
            //     component: () => import('@/views/Home.vue')
            // },
            // {
            //     path: '/user',
            //     name: 'user',
            //     component: () => import('@/views/User.vue')
            // },
            // {
            //     path: 'mall',
            //     name: 'mall',
            //     component: () => import('@/views/Mall.vue')
            // },
            // // {
            // //     path: 'page1',
            // //     name: 'page1',
            // //     component: () => import('@/views/Page1.vue')
            // // },
            // // {
            // //     path: 'page2',
            // //     name: 'page2',
            // //     component: () => import('@/views/Page2.vue')
            // // }
        ]
    },
    {
        path: '/login',
        name: 'login',
        component: () => import('@/views/Login.vue')
    },
    {
        path: '/404',
        name: '404',
        component: () => import('@/views/404.vue')
    }
    ]
})


export default router