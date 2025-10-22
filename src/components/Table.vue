<template>
    <div>
        <div class="table-area">
            <el-table :data="tableData" stripe border height="400">
                <el-table-column v-for="column in columnConfigs" :key="column.field" :label="column.label" :prop="column.field">
                <template #default="scope" >
                    <template v-if="column.type === 'name-tag'" >
                        <span class ="module-tag operation">{{ scope.row[column.field] }}</span>
                    </template>
                    <template v-else-if="column.type === 'value-notice'" >
                        <el-tag :type="getValueTagType(scope.row[column.field],column)">
                            {{ scope.row[column.field] }}
                        </el-tag>
                    </template>
                    <template v-else-if="column.type==='status-notice'" >
                        <el-tag :type="getTagType(scope.row[column.field])">
                            {{ scope.row[column.field] }}
                        </el-tag>
                    </template>
                    <template v-else-if="column.type === 'normal'">
                            {{ scope.row[column.field] }}
                    </template>
                    <template v-else>
                            {{ scope.row[column.field] }}
                    </template>
                </template>
                </el-table-column>
            </el-table>
            
        </div>

        <div class="pagination" v-if="tableData.length">
            <el-pagination
                :current-page="currentPage"
                :page-size="pageSize"
                :page-sizes="[100, 200, 500, 1000]"
                :total="total"
                layout="total, sizes, prev, pager, next, jumper"
                @size-change="handleSizeChange"
                @current-change="handleCurrentChange"
            />
        </div>
    </div>
   
</template>

<script setup>
     import {ref,watch,computed} from 'vue';

    // 映射对象方法
    const tagTypeMap = {
    '高危': 'danger',
    '中危': 'warning',
    '低危': 'info',
    '正常': 'success'
    };

    // 枚举配置方法
    const getTagType = (value) => {
        switch(value) {
            case '高危': return 'danger';
            case '警告': return 'danger';
            case '不合格': return 'danger';
            case '未处理': return 'danger';
            case '中危': return 'warning';
            case '低危': return 'info';
            case '正常': return 'success';
            case '合格': return 'success';
            case '已处理': return 'success';
            default: return 'info';
        }
    };

    const getValueTagType = (value,column)=>{
        if(value>column.upperLimit)
            return column.upperTag;
        if(value>column.lowerLimit)
            return column.middleTag;
        else
            return column.lowerTag;
    };

    // 配置驱动法
    const tagConfig = {
    level: {
        '高危': 'danger',
        '中危': 'warning',
        '低危': 'info',
        '正常': 'success'
    },
    status: {
        '已完成': 'success',
        '处理中': 'primary',
        '待处理': 'info',
        '已拒绝': 'danger'
    }
    };

    const props = defineProps({
        columnConfigs:{
            type:Array,
            default:[
                        {
                            label:'模块名称',
                            field:'moduleName',
                            type:'name-tag'
                        },
                        {
                            label:'日期',
                            field:'date',
                            type:'normal'
                        },
                        {
                            label:'运行时间(小时)',
                            field:'runtime',
                            type:'normal'
                        },
                        {
                            label:'运行次数',
                            field:'runCount',
                            type:'normal'
                        },
                        {
                            label:'故障次数',
                            field:'failureCount',
                            type:'normal'
                        },
                        {
                            label:'可用率(%)',
                            field:'availability',
                            upperLimit: 95,
                            lowerLimit: 90,
                            upperTag:'success',
                            middleTag:'warning',
                            lowerTag:'danger',
                            type:'value-notice'
                        },
                        {
                            label:'上次维护',
                            field:'lastMaintenance',
                            type:'normal'
                        },
                        {
                            label:'状态',
                            field:'status',
                            type:'status-notice'
                    }]
        },
        tableData:{
            type:Array,
            default:[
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
                    ]
        },
        operationData:{
            type:Array,
            default:[]
        },
        total:{
            type:Number,
            default:10
        },
        page:{
            type:Number,
            default:1
        },
        pageSize:{
            type:Number,
            default:10
        }

    });
    
    const currentPage = ref(props.page);

    const pageSize = ref(props.pageSize);

    watch(()=>props.page,(newVal)=>{
        currentPage.value = newVal;
    });
    watch(()=>props.pageSize,(newVal)=>{
        pageSize.value = newVal;
    })

    const emit = defineEmits(['update:page','update:pageSize','pageChanged']);

    const loadData = ()=>{
        emit('pageChanged', { page: currentPage.value, pageSize: pageSize.value });
    };

    const handleSizeChange = (newSize)=>{
        pageSize.value = newSize;
        currentPage.value = 1;
        emit('update:pageSize', newSize);
        emit('update:page', 1);
        loadData();
    };

    const handleCurrentChange = (newPage)=>{
        currentPage.value = newPage;
        emit('update:page', newPage);
        loadData();
    };

</script>

<style>
    .table-area {
        width: 100%;
        padding: 20px;
        align-items: center;
    }
   .pagination {
        margin-top: 20px;
        display: flex;
        justify-content: flex-end;
    }
    .export-btn {
        margin-bottom: 15px;
        display: flex;
        justify-content: flex-end;
    }
    .module-tag.operation {
        background: #ecf5ff;
        color: #409EFF;
    } 
       

</style>