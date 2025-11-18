<script setup>
import componentAside from '../components/componentAside.vue';
import componentHeader from '../components/componentHeader.vue';
import componentTab from '@/components/componentTab.vue'
</script>

<template>
  <div class="common-layout">
    <el-container class="lay-container">

      <componentAside></componentAside>

      <el-container>
        <el-header class="el-header">
          <componentHeader></componentHeader>
        </el-header>
        <componentTab></componentTab>
        <el-main>
          <router-view></router-view>
        </el-main>

      </el-container>
    </el-container>
  </div>
</template>

<style scoped lang="less">
.common-layout,
.lay-container {
  height: 100%;
}

.el-header {
  background-color: #333;
}
</style>
