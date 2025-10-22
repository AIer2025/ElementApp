<template>
  <el-menu
    :default-active="activeIndex"
    class="el-menu-demo"
    mode="horizontal"
    @select="handleSelect"
  >
    <el-menu-item index="1">
        <router-link to="/operation">运行数据</router-link>
    </el-menu-item>
    <el-menu-item index="2">
        <router-link to="/monitor">监控数据</router-link>
    </el-menu-item>
    <el-menu-item index="3">
        <router-link to="/precision">精度数据</router-link>
    </el-menu-item>
    <el-menu-item index="4">
        <router-link to="/alarm">报警数据</router-link>
    </el-menu-item>
  </el-menu>
  <div class="h-6" />
 
</template>

<script lang="ts" setup>
    import { ref } from 'vue'

    const activeIndex = ref('1')

    const handleSelect = (key: string, keyPath: string[]) => {
        console.log(key, keyPath)
    }
</script>
