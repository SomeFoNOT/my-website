<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAllDataStore } from "@/store/index.js"
import { useRoute, useRouter } from 'vue-router';
// const list = ref([
//   {
//     path: '/home',
//     name: 'home',
//     label: '首页',
//     icon: 'house',
//     url: 'Home'
//   },
//   {
//     path: '/mall',
//     name: 'mall',
//     label: '商品管理',
//     icon: 'video-play',
//     url: 'Mall'
//   },
//   {
//     path: '/user',
//     name: 'user',
//     label: '用户管理',
//     icon: 'user',
//     url: 'User'
//   },
//   {
//     path: 'other',
//     label: '其他',
//     icon: 'location',
//     children: [
//       {
//         path: '/page1',
//         name: 'page1',
//         label: '页面1',
//         icon: 'setting',
//         url: 'Page1'
//       },
//       {
//         path: '/page2',
//         name: 'page2',
//         label: '页面2',
//         icon: 'setting',
//         url: 'Page2'
//       }
//     ]
//   }
// ])

const store = useAllDataStore()
const list = computed(() => {
  return store.state.menuList
})
const route = useRoute()
const router = useRouter()
const activeMenu = computed(() => route.path)
const noChildren = computed(() => list.value.filter(item => !item.children))
const hasChildren = computed(() => list.value.filter(item => item.children))


const handleMenu = (item) => {
  router.push(item.path)
  store.selectMenu(item)
}
const handleSub = (item) => {
  router.push(item.path)
}


</script>

<template>




  <el-aside :width="store.state.asideWidth">
    <el-menu background-color="#545c64" text-color="#fff" :default-active="activeMenu"
      :collapse="store.state.isCollapse" :collapse-transition="false">
      <h3 v-show="store.state.isCollapse">后台</h3>
      <h3 v-show="!store.state.isCollapse">后台管理系统</h3>
      <el-menu-item v-for="item in noChildren" :key="item.path" :index="item.path" @click="handleMenu(item)">
        <component class="icons" :is="item.icon"></component>
        <span>{{ item.label }}</span>
      </el-menu-item>




      <el-sub-menu v-for="item in hasChildren" :key="item.path" :index="item.path">
        <template #title>
          <component class="icons" :is="item.icon"></component>
          <span>{{ item.label }}</span>
        </template>
        <el-menu-item-group>
          <el-menu-item v-for="subItem in item
            .children" :key="subItem.path" @click="handleSub(subItem)" :index="subItem.path">
            <component class="icons" :is="subItem.icon"></component>
            <span>{{ subItem.label }}</span>
          </el-menu-item>
        </el-menu-item-group>


      </el-sub-menu>
    </el-menu></el-aside>
</template>

<style scoped lang="less">
.icons {
  width: 18px;
  height: 18px;
  margin-right: 5px;
}

.el-menu {
  border-right: none;
  background-color: #545c64;

  h3 {
    line-height: 48px;
    color: #fff;
    text-align: center;
    background-color: #545c64;
  }
}

.el-aside {
  height: 100% !important;
  background-color: #545c64;
}
</style>