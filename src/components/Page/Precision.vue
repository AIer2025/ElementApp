<template>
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

     <div class="chart-container">
        <!-- 这里可以放置精度数据的图表 -->
        <div style="text-align: center; padding: 100px 0; background: #f9fafc; border-radius: 8px;">
            <el-text type="info">精度数据趋势图表区域</el-text>
        </div>
    </div>

    <!-- 表格数据导出按钮 -->
    <div class="export-btn">
        <el-button type="success" @click="exportExcel">导出Excel</el-button>
    </div> 

    <!-- 表格数据 -->
    <div class="table-area">
      <Table :column-configs="columnConfigs" :table-data="tableData"/>
    </div>
</template>

<script setup>
    import {ref,reactive,onMounted} from 'vue';
    import {ExportExcel} from '../../utils/Excel.js';
    import Search from '../Search.vue'
    import Table from '../Table.vue';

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
            label:'测试日期',
            field:'testDate',
            type:'normal'
        },{
            label:'设置值',
            field:'setValue',
            type:'normal'
        },{
            label:'实际值',
            field:'actualValue',
            type:'normal'
        },{
            label:'偏差值',
            field:'deviation',
            upperLimit: 1,
            lowerLimit: 0.5,
            upperTag:'danger',
            middleTag:'warning',
            lowerTag:'success',
            type:'value-notice'
        },{
            label:'平均值',
            field:'average',
            type:'normal'
        },{
            label:'方差',
            field:'variance',
            type:'normal'
        },{
            label:'标准差',
            field:'standardDeviation',
            type:'normal'
        },{
            label:'测试人员',
            field:'testOperator',
            type:'normal'
        },{
            label:'结果',
            field:'result',
            type:'status-notice'
        }
    ];

    //定义导出Excel标题映射
    const headers = {
        moduleName: '模块名称',
        testDate: '测试日期',
        setValue: '设置值',
        actualValue: '实际值',
        deviation: '故障偏差次数',
        average: '平均值',
        variance: '方差',
        standardDeviation: '标准差',
        testOperator: '测试人员',
        result: '测试结果'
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
         precisionQuery.moduleName = '';
        precisionQuery.testDate = '';
        precisionQuery.page = 1;
    };

    // 精度数据查询条件
    const precisionQuery = reactive({
        moduleName: '',
        testDate: '',
        page: 1,
        limit: 10
    });
    

    // 加载精度数据
    const loadPrecisionData = () => {
        // 模拟API调用
        setTimeout(() => {
          
        }, 300);
    };

    // 初始化数据
    const loadInitData = ()=>{
        setTimeout(()=>{
                moduleOptions.value=['模块A', '模块B', '模块C', '模块D', '模块E', '模块EE'];
                platformOptions.value =['平台1','平台2','平台3','平台4','平台5'];
                tableData.value =[
                    { moduleName: '模块A', testDate: '2023-06-01', setValue: 10.0, actualValue: 9.98, deviation: -0.02, average: 9.99, variance: 0.0002, standardDeviation: 0.014, testOperator: '张三', result: '合格' },
                    { moduleName: '模块B', testDate: '2023-06-01', setValue: 10.0, actualValue: 10.05, deviation: 0.05, average: 10.02, variance: 0.0004, standardDeviation: 0.020, testOperator: '李四', result: '合格' },
                    { moduleName: '模块C', testDate: '2023-06-01', setValue: 10.0, actualValue: 9.92, deviation: -0.08, average: 9.95, variance: 0.0006, standardDeviation: 0.024, testOperator: '王五', result: '合格' },
                    { moduleName: '模块D', testDate: '2023-06-01', setValue: 10.0, actualValue: 10.12, deviation: 0.12, average: 10.07, variance: 0.0008, standardDeviation: 0.028, testOperator: '赵六', result: '不合格' },
                    { moduleName: '模块E', testDate: '2023-06-01', setValue: 10.0, actualValue: 9.97, deviation: -0.03, average: 9.99, variance: 0.0001, standardDeviation: 0.010, testOperator: '钱七', result: '合格' },
                    { moduleName: '模块A', testDate: '2023-06-02', setValue: 10.0, actualValue: 10.01, deviation: 0.01, average: 10.00, variance: 0.0001, standardDeviation: 0.010, testOperator: '张三', result: '合格' },
                    { moduleName: '模块B', testDate: '2023-06-02', setValue: 10.0, actualValue: 9.96, deviation: -0.04, average: 9.98, variance: 0.0002, standardDeviation: 0.014, testOperator: '李四', result: '合格' },
                    { moduleName: '模块C', testDate: '2023-06-02', setValue: 10.0, actualValue: 10.03, deviation: 0.03, average: 10.01, variance: 0.0002, standardDeviation: 0.014, testOperator: '王五', result: '合格' },
                    { moduleName: '模块D', testDate: '2023-06-02', setValue: 10.0, actualValue: 9.88, deviation: -0.12, average: 9.94, variance: 0.0007, standardDeviation: 0.026, testOperator: '赵六', result: '不合格' },
                    { moduleName: '模块E', testDate: '2023-06-02', setValue: 10.0, actualValue: 10.02, deviation: 0.02, average: 10.01, variance: 0.0001, standardDeviation: 0.010, testOperator: '钱七', result: '合格' }
                ];
        },300);
       
    }

    // 导出Excel
    const exportExcel = () => {
        setTimeout(() => {
             ExportExcel(headers,tableData.value,"精度数据");
        }, 1500);
    };

    onMounted(()=>{
        loadInitData();
    });

</script>