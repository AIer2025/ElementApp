<template>
    <!-- 数据卡片 -->
    <div class="card-board">
        <CardBoard :menuItems = "cardItems"/>
    </div>

    <!-- 搜索 -->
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
    <div class="Alarm">
     <Table :column-configs="columnConfigs" :table-data="tableData"/>
    </div>
</template>

<script setup>
    import {ref,reactive,onMounted} from 'vue';
    import {ExportExcel} from '../../utils/Excel.js';
    import Search from '../Search.vue'
    import CardBoard from '../CardBoard.vue'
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
            label:'报警代码',
            field:'alarmCode',
            type:'normal'
        },{
            label:'报警信息',
            field:'alarmInfo',
            type:'normal'
        },{
            label:'报警时间',
            field:'alarmTime',
            type:'normal'
        },{
            label:'报警级别',
            field:'level',
            type:'status-notice'
        },{
            label:'处理状态',
            field:'status',
            type:'status-notice'
        },{
            label:'处理人',
            field:'handler',
            type:'normal'
        },{
            label:'处理时间',
            field:'handleTime',
            type:'normal'
        },{
            label:'处理说明',
            field:'description',
            type:'normal'
        }
    ]

    //定义导出Excel标题映射
    const headers = {
        moduleName: '模块名称',
        alarmCode: '报警代码',
        alarmInfo: '报警信息',
        alarmTime: '报警时间',
        level: '报警等级',
        status: '状态',
        handler: '处理人员',
        handleTime: '处理时间',
        description: '报警描述'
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
         alarmQuery.moduleName = '';
        alarmQuery.level = '';
        alarmQuery.dateRange = [];
        alarmQuery.page = 1;
    };
 

    // 报警级别选项
    const alarmLevelOptions = ref([
        { value: '高危', label: '高危' },
        { value: '中危', label: '中危' },
        { value: '低危', label: '低危' }
    ]);

    // 报警数据查询条件
    const alarmQuery = reactive({
        moduleName: '',
        level: '',
        dateRange: [],
        page: 1,
        limit: 10
    });
    
    // 报警统计数据
    const alarmStats = reactive({
        todayAlarms: 5,
        weekAlarms: 23,
        pendingAlarms: 8,
        resolvedAlarms: 42
    });
    
 

    // 加载报警数据
    const loadAlarmData = () => {
        // 模拟API调用
        setTimeout(() => {
        }, 300);
    };

    // 初始化数据
    const loadInitData = ()=>{
        setTimeout(()=>{
                moduleOptions.value=['模块A', '模块B', '模块C', '模块D', '模块E', '模块EE'];
                platformOptions.value =['平台1','平台2','平台3','平台4','平台5'];
                cardItems.value = [
                {
                    type:'',
                    label:'今日报警次数',
                    value:'10'
                },  
                {
                    type:'warning',
                    label:'本周报警次数',
                    value:'105'
                }, 
                {
                    type:'danger',
                    label:'未处理报警',
                    value:'1025'
                }, 
                {
                    type:'success',
                    label:'已解决报警',
                    value:'1025'
                }
                ];
                tableData.value =[
                    { moduleName: '模块A', alarmCode: 'A001', alarmInfo: '温度过高', alarmTime: '2023-06-01 10:23:45', level: '中危', status: '已处理', handler: '张三', handleTime: '2023-06-01 10:35:22', description: '调整冷却系统' },
                    { moduleName: '模块B', alarmCode: 'B002', alarmInfo: '压力异常', alarmTime: '2023-06-01 11:45:12', level: '高危', status: '已处理', handler: '李四', handleTime: '2023-06-01 11:50:33', description: '检查压力阀' },
                    { moduleName: '模块C', alarmCode: 'C003', alarmInfo: '振动超标', alarmTime: '2023-06-01 14:12:33', level: '中危', status: '已处理', handler: '王五', handleTime: '2023-06-01 14:25:11', description: '调整平衡' },
                    { moduleName: '模块D', alarmCode: 'D004', alarmInfo: '通信中断', alarmTime: '2023-06-01 16:34:22', level: '低危', status: '未处理', handler: '', handleTime: '', description: '' },
                    { moduleName: '模块E', alarmCode: 'E005', alarmInfo: '精度偏差', alarmTime: '2023-06-01 17:22:11', level: '中危', status: '已处理', handler: '赵六', handleTime: '2023-06-01 17:45:39', description: '重新校准' },
                    { moduleName: '模块A', alarmCode: 'A006', alarmInfo: '电源波动', alarmTime: '2023-06-02 09:15:27', level: '低危', status: '已处理', handler: '张三', handleTime: '2023-06-02 09:25:44', description: '检查电源线路' },
                    { moduleName: '模块B', alarmCode: 'B007', alarmInfo: '速度异常', alarmTime: '2023-06-02 10:33:19', level: '高危', status: '未处理', handler: '', handleTime: '', description: '' },
                    { moduleName: '模块C', alarmCode: 'C008', alarmInfo: '温度传感器故障', alarmTime: '2023-06-02 11:45:55', level: '中危', status: '已处理', handler: '王五', handleTime: '2023-06-02 12:05:33', description: '更换传感器' },
                    { moduleName: '模块D', alarmCode: 'D009', alarmInfo: '压力过低', alarmTime: '2023-06-02 13:22:41', level: '中危', status: '已处理', handler: '李四', handleTime: '2023-06-02 13:35:28', description: '检查密封性' },
                    { moduleName: '模块E', alarmCode: 'E010', alarmInfo: '通信超时', alarmTime: '2023-06-02 15:17:33', level: '低危', status: '已处理', handler: '赵六', handleTime: '2023-06-02 15:25:19', description: '重启通信模块' }
                ];
        },300);
       
    }

    // 导出Excel
    const exportExcel = () => {
        setTimeout(() => {
             ExportExcel(headers,tableData.value,"报警数据");
        }, 1500);
    };

    onMounted(()=>{
        loadInitData();
    });
</script>
