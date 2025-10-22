<template>
    <div class="cards-container">
        <div :class="item.type" class="stat-card" v-for="item in menuItems" :key="item" >
            <div class="stat-label">{{ item.label }}</div>
            <div class="stat-value">{{item.value}}</div>
        </div>
    </div>
    
  
</template>

<script setup>
  defineProps ({
        menuItems: {
        type: Array,
        required: true,
        default: () => []
    }
   }) ;

</script>

<style scoped>
    * {
        align-items: center;
        text-align: center;
      }
     .cards-container {    
            padding: 10px;
            align-items: center;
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

</style>