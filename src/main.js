import { createApp } from 'vue'
import '@/assets/less/index.less'
import App from './App.vue'
import router from './router'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import { createPinia } from 'pinia'
import '@/api/mock.js'
import { useAllDataStore } from './store'
function isRoute(to) {
    return router.getRoutes().filter(item => item.path === to.path).length > 0
}

router.beforeEach((to, form) => {
    if (to.path !== '/login' && !store.state.token) {
        return { name: 'login' }
    }

    if (!isRoute(to)) {
        //跳转到404界面
        return { name: "404" }
    }
})

const app = createApp(App)
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}

app.use(ElementPlus)
const pinia = createPinia()
app.use(pinia)


const store = useAllDataStore()
store.addMenu(router, "refresh")
app.use(router).mount("#app")
