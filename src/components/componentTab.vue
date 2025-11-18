<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router';
import { useAllDataStore } from '../store';
const store = useAllDataStore()
const tags = computed(() => store.state.tags)
const route = useRoute()
const router = useRouter()
const handleMenu = (tag) => {
    router.push(tag.name)
    store.selectMenu(tag)
}
const handleClose = (tag, index) => {
    store.updateTags(tag)
    //只有当关闭的tab对应当前页面的时候，才需要做一些操作
    if (tag.name !== route.name) return

    //tags.length，这个长度是点击之前的tabs数量-1，因为上面我们删除了一个tab
    //如果关闭的是最后一个
    if (index === store.state.tags.length) {
        //联动面包屑
        store.selectMenu(tags.value[index - 1])
        //跳转到前一个tab
        router.push(tags.value[index - 1].name)
    } else {
        //如果不是最后一个，则让删除后处于这个索引的tab进行联动
        store.selectMenu(tags.value[index])
        router.push(tags.value[index].name)
    }
}
</script>

<template>
    <div class="tags">
        <el-tag v-for="(tag, index) in tags" :key="tag.name" :closable="tag.name !== 'home'"
            @close="handleClose(tag, index)" @click="handleMenu(tag)"
            :effect="route.name === tag.name ? 'dark' : 'plain'">
            {{ tag.label }}
        </el-tag>
    </div>


</template>

<style scoped lang="less">
.tags {
    margin: 20px 20px 0;

}

.el-tag {
    margin-right: 10px;
}
</style>