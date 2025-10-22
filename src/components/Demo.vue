<template>
   <div class="app-container">
        <!-- 标题 -->
        <div class="header">
            <h1>模块数据监控系统</h1>
            <div>
                <el-button type="info" @click="logout">退出系统</el-button>
            </div>
        </div>

        <!-- 菜单  v-for="item in menuItems" :key = "item" :name ="item.name" :label ="item.label" -->
        <div class="main-menu">
            <Menu/>
        </div>

         <!-- 主内容 -->
        <div class="main-content">
          <router-view></router-view>
        </div>   
              
    </div>
</template>


<script setup>
    import {ref, onMounted} from 'vue';
    import Menu from './Menu.vue';
   
    // 报警级别选项
    const alarmLevelOptions = ref([
        { value: '高危', label: '高危' },
        { value: '中危', label: '中危' },
        { value: '低危', label: '低危' }
    ]);
  

    // 退出系统
    const logout = () => {
        ElMessageBox.confirm('确定要退出系统吗？', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
        }).then(() => {
            ElMessage.success('已退出系统');
        }).catch(() => {
            // 取消退出
        });
    };

    onMounted(()=>{
          //this.loadOperationData();
    });
       
    
     
</script>


<style scoped>
   * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }
    body {
        font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
        background-color: #f5f7fa;
        color: #333;
        line-height: 1.6;
    }
    .main-menu{
        margin-bottom: 20px;
    }
    .app-container {
        min-height: 100vh;
        padding: 20px;
    }
    .header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
        padding-bottom: 15px;
        border-bottom: 1px solid #e6e6e6;
    }
    .header h1 {
        color: #409EFF;
        font-size: 24px;
        font-weight: 600;
    }
    .main-content {
        background: #fff;
        border-radius: 8px;
        box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
        overflow: hidden;
    }
    .search-area {
        padding: 20px;
        background: #f9fafc;
        border-bottom: 1px solid #ebeef5;
    }
    .search-form {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
        gap: 15px;
    }
    
    
    .stats-cards {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
        gap: 15px;
        margin-bottom: 20px;
    }
    .stat-card {
        background: linear-gradient(45deg, #409EFF, #64b5ff);
        color: white;
        padding: 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }
    .stat-card.danger {
        background: linear-gradient(45deg, #F56C6C, #f78989);
    }
    .stat-card.success {
        background: linear-gradient(45deg, #67C23A, #85ce61);
    }
    .stat-card.warning {
        background: linear-gradient(45deg, #E6A23C, #ebb563);
    }
    .stat-value {
        font-size: 24px;
        font-weight: bold;
        margin: 10px 0;
    }
    .stat-label {
        font-size: 14px;
        opacity: 0.9;
    }
    .module-tag {
        display: inline-block;
        padding: 5px 10px;
        border-radius: 4px;
        font-size: 12px;
        margin-right: 5px;
    }
    
    .module-tag.precision {
        background: #f0f9eb;
        color: #67C23A;
    }
    .module-tag.monitor {
        background: #fdf6ec;
        color: #E6A23C;
    }
    .module-tag.alarm {
        background: #fef0f0;
        color: #F56C6C;
    }
    .chart-container {
        height: 300px;
        margin-bottom: 20px;
    }
</style>