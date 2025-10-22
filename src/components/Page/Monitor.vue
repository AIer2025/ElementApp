<template>
    <!-- 数据卡片 -->
    <div class="card-board">
        <CardBoard :menuItems = "cardItems"/>
    </div>

     <!-- 搜索 监控时间-->
    <div class = "search">
        <Search v-model:selectedModule="selectedModule" v-model:date-range="dateRange" 
            v-model:module-options="moduleOptions"
            v-model:selectedPlatform = "selectedPlatform"
            v-model:platform-options="platformOptions"
            @update:selected-module = "selectedModule = $event"
            @update:date-range = "dateRange = $event"
            @search = "handleSearch"
            @reset = "handleReset"/>
    </div>

    <!-- 表格数据导出按钮 -->
    <div class="export-btn">
        <el-button type="success" @click="exportExcel">导出Excel</el-button>
    </div> 

    <!-- 表格数据 -->
    <div class="table-area">
       <Table :table-data="tableData" :column-configs="columnConfigs"/>
    </div>
</template>

<script setup>
    import {ref,reactive,onMounted} from 'vue';
    import {ExportExcel} from '../../utils/Excel.js';
    import Search from '../Search.vue';
    import CardBoard from '../CardBoard.vue';
    import Table from '../Table.vue';

    // 卡片显示数据
    const cardItems = ref([]);
    // 表格数据
    const tableData = ref([]);
    // 选择日期范围
    const dateRange = ref([]);
    // 选中的平台
    const selectedPlatform = ref('');
    // 选中的模块
    const selectedModule = ref('');
    // 平台选项
    const platformOptions = ref([]);
    // 模块选项
    const moduleOptions = ref([]);

    //数据表 列配置
    const columnConfigs = [
        {
            label:'模块名称',
            field:'moduleName',
            type:'name-tag'
        },
        {
            label:'监控时间',
            field:'monitorTime',
            type:'normal'
        },{
            label:'振动频率(Hz)',
            field:'vibration',
            type:'normal'
        },{
            label:'运行速度(RPM)',
            field:'speed',
            type:'normal'
        },{
            label:'运行时间(小时)',
            field:'runtime',
            type:'normal'
        },{
            label:'运行温度(°C)',
            field:'temperature',
            upperLimit: 80,
            lowerLimit: 60,
            upperTag:'danger',
            middleTag:'warning',
            lowerTag:'success',
            type:'value-notice'
        },{
            label:'运行压力(kPa)',
            field:'pressure',
            upperLimit: 300,
            lowerLimit: 200,
            upperTag:'danger',
            middleTag:'warning',
            lowerTag:'success',
            type:'value-notice'
        },{
            label:'功率(W)',
            field:'power',
            type:'normal'
        },{
            label:'状态',
            field:'status',
            type:'status-notice'
        }
    ]

    //定义导出Excel标题映射
    const headers = {
        moduleName: '模块名称',
        monitorTime: '监控时间',
        vibration: '振动频率Hz',
        speed: '运行速度rpm',
        runtime: '运行时间h',
        temperature: '温度℃',
        pressure: '压力kpa',
        power: '功率w',
        status: '状态'
    };

    // 数据查询条件
    const monitorQuery = reactive({
        moduleName: '',
        monitorTime: '',
        page: 1,
        limit: 10
    });
      
   

    // 加载监控数据
    const loadMonitorData = () => {
        // 模拟API调用
        setTimeout(() => {
        }, 300);
    };


    // 搜索按钮
    const handleSearch = (query) => {
        console.log('搜索参数:', query);
        alert(`执行搜索: 模块=${query.selectedModule}, 日期=${query.dateRange.join(' 至 ')}`);
      
    };
    // 重置按钮
    const handleReset = () => {
        console.log('重置搜索条件');
        alert('搜索条件已重置');
        monitorQuery.moduleName = '';
        monitorQuery.monitorTime = '';
        monitorQuery.page = 1;
      
    };
    
    // 初始化数据
    const loadInitData = ()=>{
        setTimeout(()=>{
                moduleOptions.value=['模块A', '模块B', '模块C', '模块D', '模块E', '模块EE'];
                platformOptions.value =['平台1','平台2','平台3','平台4','平台5'];
                cardItems.value = [
                    {
                        type:'',
                        label:'当前振动频率',
                        value:'124.5 Hz'
                    },  
                    {
                        type:'success',
                        label:'平均运行速度',
                        value:'2450 rpm'
                    }, 
                    {
                        type:'danger',
                        label:'最高温度',
                        value:'72.5 °C'
                    }, 
                    {
                        type:'warning',
                        label:'平均压力',
                        value:'215.3 kPa'
                    }
                ];
                tableData.value =[
                { moduleName: '模块A', monitorTime: '2023-06-01 08:30:15', vibration: 120.5, speed: 2400, runtime: 2456, temperature: 55.2, pressure: 110.5, power: 1250, status: '正常' },
                { moduleName: '模块B', monitorTime: '2023-06-01 08:30:20', vibration: 118.3, speed: 2380, runtime: 2134, temperature: 68.7, pressure: 215.3, power: 1320, status: '正常' },
                { moduleName: '模块C', monitorTime: '2023-06-01 08:30:25', vibration: 122.1, speed: 2420, runtime: 1987, temperature: 71.2, pressure: 208.7, power: 1280, status: '正常' },
                { moduleName: '模块D', monitorTime: '2023-06-01 08:30:30', vibration: 130.5, speed: 2480, runtime: 2256, temperature: 75.8, pressure: 225.4, power: 1350, status: '警告' },
                { moduleName: '模块E', monitorTime: '2023-06-01 08:30:35', vibration: 119.8, speed: 2360, runtime: 2310, temperature: 67.5, pressure: 212.8, power: 1265, status: '正常' },
                { moduleName: '模块A', monitorTime: '2023-06-01 12:30:15', vibration: 121.2, speed: 2410, runtime: 2457, temperature: 68.3, pressure: 211.2, power: 1260, status: '正常' },
                { moduleName: '模块B', monitorTime: '2023-06-01 12:30:20', vibration: 119.5, speed: 2390, runtime: 2135, temperature: 70.2, pressure: 216.8, power: 1335, status: '正常' },
                { moduleName: '模块C', monitorTime: '2023-06-01 12:30:25', vibration: 123.8, speed: 2430, runtime: 1988, temperature: 73.5, pressure: 209.5, power: 1290, status: '正常' },
                { moduleName: '模块D', monitorTime: '2023-06-01 12:30:30', vibration: 132.7, speed: 2500, runtime: 2257, temperature: 78.2, pressure: 228.7, power: 1370, status: '警告' },
                { moduleName: '模块E', monitorTime: '2023-06-01 12:30:35', vibration: 120.3, speed: 2375, runtime: 2311, temperature: 89.1, pressure: 213.5, power: 1270, status: '正常' }
                ];
        },300);
       
    };

    // 导出Excel
    const exportExcel = () => {
        setTimeout(() => {
             ExportExcel(headers,tableData.value,"监控数据");
        }, 1500);
    };   

    onMounted(()=>{
         loadInitData();
    });


</script>
