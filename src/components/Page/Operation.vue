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
        <el-button type="success" @click="exportExcel">全部导出Excel</el-button>
    </div> 

    <!-- 表格数据 -->
    <div class="table">
        <Table :table-data="tableData" :column-configs="columnConfigs" :page="page" 
        :page-size="pageSize" :total="total" 
        @page-Changed = "handlePageChanged"/>
    </div>

    <!-- 图表容器 -->
    <div class="chart-container">
        <div ref="chartRef" style="width: 100%; height: 800px;"></div>
    </div>

</template>

<script setup>
    import {ref,onMounted,onUnmounted,nextTick} from 'vue';
    import {ExportExcel} from '../../utils/Excel.js';
    import Search from '../Search.vue';
    import CardBoard from '../CardBoard.vue';
    import Table from '../Table.vue';
    import {GetOperationDataFromRemote } from '../../api/common.js'

    import * as echarts from 'echarts/core';
    import {
        TitleComponent,
        ToolboxComponent,
        TooltipComponent,
        GridComponent,
        DataZoomComponent,
        LegendComponent
    } from 'echarts/components';
    import { LineChart, BarChart } from 'echarts/charts';
    import { UniversalTransition } from 'echarts/features';
    import { CanvasRenderer } from 'echarts/renderers';

    echarts.use([
        TitleComponent,
        ToolboxComponent,
        TooltipComponent,
        GridComponent,
        DataZoomComponent,
        LegendComponent,
        LineChart,
        BarChart,
        CanvasRenderer,
        UniversalTransition
    ]);

    // 响应式引用图表容器和实例
    const chartRef = ref(null);
    const chartInstance = ref(null);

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


    const total = ref(0);
    const page = ref(1);
    const pageSize = ref(100);

    // 数据表 列配置
    const columnConfigs = ref([
        {
            label:'模块名称',
            field:'moduleName',
            type:'name-tag'
        },
        {
            label:'日期',
            field:'date',
            type:'normal'
        },{
            label:'运行时间(小时)',
            field:'runtime',
            type:'normal'
        },{
            label:'运行次数',
            field:'runCount',
            type:'normal'
        },{
            label:'故障次数',
            field:'failureCount',
            type:'normal'
        },{
            label:'可用率(%)',
            field:'availability',
            upperLimit: 95,
            lowerLimit: 90,
            upperTag:'success',
            middleTag:'warning',
            lowerTag:'danger',
            type:'value-notice'
        },{
            label:'上次维护',
            field:'lastMaintenance',
            type:'normal'
        },{
            label:'状态',
            field:'status',
            type:'status-notice'
        }
    ]);
    
    //定义导出Excel标题映射
    const headers = {
        moduleName: '模块名称',
        date: '日期',
        runtime: '运行时间（小时）',
        runCount: '运行次数',
        failureCount: '故障次数',
        availability: '可用率（%）',
        lastMaintenance: '上次维护',
        status: '状态'
    };

    let dataList = [];

    // 初始化图表
    const initChart=()=>{
        if (!chartRef.value) return;
    
        // 销毁已存在的图表实例
        if (chartInstance.value) {
            chartInstance.value.dispose();
        }
        
        // 初始化图表
        chartInstance.value = echarts.init(chartRef.value);
        
        // 图表配置
        const option = {
            title: {
                text: '运行数据趋势分析',
                left: 'center',
                textStyle: {
                    color: '#409EFF',
                    fontSize:16
                }
            },
            tooltip: {
                trigger: 'axis',
                axisPointer: {
                    type: 'cross',
                    label: {
                        backgroundColor: '#6a7985'
                    }
                }
            },
            legend: {
                data: ['运行时间', '运行次数', '故障次数'],
                top: 40
            },
            grid: {
                left: '3%',
                right: '4%',
                bottom: '3%',
                containLabel: true
            },
            xAxis: {
                type: 'category',
                boundaryGap: false,
                data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月']
            },
            yAxis: {
                type: 'value'
            },
            series: [
                {
                    name: '运行时间',
                    type: 'line',
                    stack: '总量',
                    smooth: true,
                    data: [120, 132, 101, 134, 90, 230, 210],
                    itemStyle: {
                        color: '#409EFF'
                    }
                },
                {
                    name: '运行次数',
                    type: 'line',
                    stack: '总量',
                    smooth: true,
                    data: [220, 182, 191, 234, 290, 330, 310],
                    itemStyle: {
                        color: '#67C23A'
                    }
                },
                {
                    name: '故障次数',
                    type: 'line',
                    stack: '总量',
                    smooth: true,
                    data: [150, 232, 201, 154, 190, 330, 410],
                    itemStyle: {
                        color: '#E6A23C'
                    }
                }
            ]
        };
        
        // 设置图表选项
        chartInstance.value.setOption(option);
        
        // 响应窗口大小变化
        window.addEventListener('resize', handleResize);
    };

    // 处理窗口大小变化
    const handleResize = () => {
        if (chartInstance.value) {
            chartInstance.value.resize();
        }
    };

    // 根据数据更新图表
    const updateChartWithData = () => {
        if (!chartInstance.value) return;
        
        const valueFields = ['key1', 'key2', 'key3','key4'];
        const colors = {
            key1: '#409EFF',
            key2: '#67C23A', 
            key3: '#E6A23C',
            key4: '#F56C6C',
            default: '#909399'
        };
        // 提取X轴数据（日期）
        const xAxisData = [...new Set(tableData.value.map(item => item['date']))].sort();

        // 生成系列数据
        const series = valueFields.map(field => {
            // 为每个字段生成数据点
            const data = xAxisData.map(date => {
                // 查找对应日期的数据
                const item = tableData.value.find(d => d['date'] === date);
                return item ? (item[field] || 0) : 0;
            });
             return {
                name: columnConfigs.value.find(c=>c['field'] === field)['label'],//getFieldDisplayName(field)
                type: 'line',
                data: data,
                smooth: true,
                itemStyle: {
                    color: colors[field] || colors.default
                },
                lineStyle: {
                    width: 2
                },
                symbol: 'circle',
                symbolSize: 6
            };
        });
        // 这里可以根据 tableData 或 dataList 来生成图表数据
        const newOption = {
            title: {
            text: '运行数据趋势分析',
            left: 'center',
            textStyle: {
                color: '#409EFF',
                fontSize: 16
            }
            },
            tooltip: {
                trigger: 'axis',
                axisPointer: {
                    type: 'cross',
                    label: {
                        backgroundColor: '#6a7985'
                    }
                }
            },
            legend: {
                data: valueFields.map(field => { const item = columnConfigs.value.find(c=>c['field'] === field);
                    return item['label'];
                }),
                top: 30
            },
            grid: {
                left: '3%',
                right: '4%',
                bottom: '3%',
                containLabel: true
            },
            xAxis: {
                type: 'category',
                boundaryGap: false,
                data: xAxisData
            },
            yAxis: {
                type: 'value'
            },
            series: series
        };
        
        chartInstance.value.setOption(newOption);
    };

    // 组件挂载后初始化
    onMounted(() => {
        loadInitData();
        // 确保DOM已渲染后初始化图表
        nextTick(() => {
            initChart();
        });
    });

    // 组件卸载前清理
    onUnmounted(() => {
        if (chartInstance.value) {
            chartInstance.value.dispose();
            chartInstance.value = null;
        }
        window.removeEventListener('resize', handleResize);
    });

    // 搜索按钮  工厂名称+产线名称+模块名称+日期范围+数据类型(运行数据、监控数据、精度数据、报警数据)
    const handleSearch = async (query) => {
      
        let data = await GetOperationDataFromRemote({
            ModuleName :query.selectedModule,
            StartDate :query.dateRange[0],
            EndDate:query.dateRange[1]
        });

        console.log('data',data);//ModuleReportCollectTaskDataItemEntities
      
        //收集所有MonitorName：
        let monitorNameSet = new Set();
        data.forEach(platform => {
            platform.TaskDatas.forEach(task => {
            task.ModuleReportCollectTaskDataItemEntities.forEach(item => {
            monitorNameSet.add(item.MonitorName);
                });
            });
        });

        console.log('monitorNameSet',monitorNameSet);

         // 将monitorNameSet转为数组，并排序（按字母顺序）
        let monitorNames = Array.from(monitorNameSet).sort();
        // 创建映射：monitorName到key的映射
        let monitorNameToKeyMap = {};
        monitorNames.forEach((name, index) => {
        monitorNameToKeyMap[name] = `key${index+1}`;
        });
        
        // 生成表头配置数组：
        let headers = [
        { label: '模块名称', field: 'moduleName', type: 'name-tag' },
        { label: '日期', field: 'date' }
            ];
                monitorNames.forEach(name => {
                headers.push({
                label: name,
                field: monitorNameToKeyMap[name]
            });
        });
        columnConfigs.value = headers;


          // 构建数据数组：
        let dataMap = {}; // 键为 moduleName_date，值为数据对象
        data.forEach(platform => {
        let moduleName = platform.ModuleName;
        platform.TaskDatas.forEach(task => {
        let date = task.CreateTime.split(' ')[0]; // 取日期部分，假设CreateTime是字符串，格式为'YYYY-MM-DD HH:mm:ss'
        let key = `${moduleName}_${date}`;
        if (!dataMap[key]) {
        dataMap[key] = {
        moduleName: moduleName,
        date: date
        };
        }
        // 然后遍历当前task的ModuleReportCollectTaskDataItemEntities
        task.ModuleReportCollectTaskDataItemEntities.forEach(item => {
        let monitorName = item.MonitorName;
        let value = item.MonitorValue;
        let fieldKey = monitorNameToKeyMap[monitorName];
        dataMap[key][fieldKey] = value;
        });
        });
        });

        //将dataMap转为数组：
        dataList = Object.values(dataMap);
        total.value = dataList.length;
        page.value = 1;
        loadData();

       
    };
    // 重置按钮
    const handleReset = () => {
        console.log('重置搜索条件');
         // 重置数据
        dataList.value = [];
        tableData.value = [];
        total.value = 0;
        page.value = 1;
        
        // 重置列配置
        columnConfigs.value = [
                {
                    label: '模块名称',
                    field: 'moduleName',
                    type: 'name-tag'
                },
                {
                    label: '日期',
                    field: 'date',
                    type: 'normal'
                }, {
                    label: '运行时间(小时)',
                    field: 'runtime',
                    type: 'normal'
                }, {
                    label: '运行次数',
                    field: 'runCount',
                    type: 'normal'
                }, {
                    label: '故障次数',
                    field: 'failureCount',
                    type: 'normal'
                }, {
                    label: '可用率(%)',
                    field: 'availability',
                    upperLimit: 95,
                    lowerLimit: 90,
                    upperTag: 'success',
                    middleTag: 'warning',
                    lowerTag: 'danger',
                    type: 'value-notice'
                }, {
                    label: '上次维护',
                    field: 'lastMaintenance',
                    type: 'normal'
                }, {
                    label: '状态',
                    field: 'status',
                    type: 'status-notice'
                }
            ];
        
            // 重新加载初始数据
            loadInitData();
    };
 
    // 初始化数据
    const loadInitData = ()=>{
        setTimeout(()=>{
                moduleOptions.value=['模块A', '模块B', '模块C', '模块D', '模块E', '模块EE'];
                platformOptions.value =['平台1','平台2','平台3'];
                cardItems.value = [
                {
                    type:'',
                    label:'总运行时间',
                    value:'1025小时'
                },  
                {
                    type:'success',
                    label:'总运行次数',
                    value:'1025'
                }, 
                {
                    type:'danger',
                    label:'总故障次数',
                    value:'1025'
                }, 
                {
                    type:'warning',
                    label:'平均运行时间',
                    value:'1025小时'
                }
                 ];
                const initData = [
                    { moduleName: '模块A', date: '2023-06-01', runtime: 8.5, runCount: 12, failureCount: 0, availability: 100, lastMaintenance: '2023-05-20', status: '正常' },
                    { moduleName: '模块B', date: '2023-06-01', runtime: 7.2, runCount: 8, failureCount: 1, availability: 87.5, lastMaintenance: '2023-05-25', status: '正常' },
                    { moduleName: '模块C', date: '2023-06-01', runtime: 9.1, runCount: 15, failureCount: 0, availability: 100, lastMaintenance: '2023-05-18', status: '正常' },
                    { moduleName: '模块D', date: '2023-06-01', runtime: 6.8, runCount: 10, failureCount: 2, availability: 80, lastMaintenance: '2023-05-22', status: '警告' },
                    { moduleName: '模块E', date: '2023-06-01', runtime: 8.3, runCount: 9, failureCount: 0, availability: 100, lastMaintenance: '2023-05-15', status: '正常' },
                    { moduleName: '模块A', date: '2023-06-02', runtime: 8.7, runCount: 13, failureCount: 0, availability: 100, lastMaintenance: '2023-05-20', status: '正常' },
                    { moduleName: '模块B', date: '2023-06-02', runtime: 7.5, runCount: 9, failureCount: 0, availability: 100, lastMaintenance: '2023-05-25', status: '正常' },
                    { moduleName: '模块C', date: '2023-06-02', runtime: 8.9, runCount: 14, failureCount: 1, availability: 92.9, lastMaintenance: '2023-05-18', status: '正常' },
                    { moduleName: '模块D', date: '2023-06-02', runtime: 7.1, runCount: 11, failureCount: 0, availability: 100, lastMaintenance: '2023-05-22', status: '正常' },
                    { moduleName: '模块E', date: '2023-06-02', runtime: 8.6, runCount: 10, failureCount: 0, availability: 100, lastMaintenance: '2023-05-15', status: '正常' }
                ];
                
                dataList.value = initData;
                total.value = initData.length;
                loadData();
        },300);
       
    }

    const handlePageChanged = ({ page:newPage, pageSize:newSize})=>{
        page.value = newPage;
        pageSize.value = newSize;
        //console.log('page,pageSize',page.value,pageSize.value);
        loadData();
    }

    // 从服务器端读取加载数据
    const loadData = ()=>{
        const startIndex = (page.value - 1) * pageSize.value;
        const endIndex = startIndex + pageSize.value;
        tableData.value = dataList.slice(startIndex, endIndex);
        //console.log(`加载数据: 页码=${page.value}, 页大小=${pageSize.value}, 起始索引=${startIndex}, 结束索引=${endIndex}`);
        //console.log(`数据总量: ${dataList.value.length}, 当前页数据: ${tableData.value.length}`);

        // 图表
        // 搜索完成后更新图表
        nextTick(() => {
            updateChartWithData();
        });


    }

    // 导出Excel
    const exportExcel = () => {
        setTimeout(() => {
             let headersEx = {};
             columnConfigs.value.forEach(config=>{
                 headersEx[config.field] = config.label;
                });
             ExportExcel(headersEx,dataList,"监控数据");
        }, 1500);
    };  

  
</script>