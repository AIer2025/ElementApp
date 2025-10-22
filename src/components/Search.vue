<template>
    <div class="search-form">
        <el-form class="el-form">
            <span class="span-container">
                <!-- 选择框 -->
                <el-form-item label="平台名称" >
                    <el-select v-model="platformSelected" placeholder="请选择平台:" clearable style="min-width:300px;">
                        <el-option v-for = "item in platformOptions" :key="item" :label="item" :value="item"/>
                    </el-select>
                </el-form-item>

                 <!-- 选择框 -->
                <el-form-item label="模块名称" >
                    <el-select v-model="moduleSelected" placeholder="请选择模块:" clearable style="min-width:300px;">
                        <el-option v-for = "item in moduleOptions" :key="item" :label="item" :value="item"/>
                    </el-select>
                </el-form-item>

                <!-- 日期 -->
                <el-form-item label="日期范围">
                    <el-date-picker
                        v-model="selectedDateRange"
                        type="daterange"
                        range-separator="至"
                        start-placeholder="开始日期"
                        end-placeholder="结束日期"
                        value-format="YYYY-MM-DD"
                        clearable/>
                    </el-form-item>

                <!-- 按钮 -->
                <el-form-item class="form-buttons">
                    <el-button type="primary" @click="loadOperationData">查询</el-button>
                    <el-button @click="resetOperationQuery">重置</el-button>
                </el-form-item>
            </span>
                 
        </el-form>
    </div>
</template>

<script setup>
    import {onMounted,computed} from 'vue';

    const props = defineProps({
        // 选中的平台
        selectedPlatform:{
            type:String,
            default:''
        }, 
        // 选中的模块
        selectedModule:{
            type:String,
            default:''
        },
        // 搜索日期
        dateRange:{
            type:Array,
            default:()=>[]
        },
        // 平台选项
        platformOptions:{
            type:Array,
            default:()=>['平台A', '平台B', '平台C', '平台D', '平台E']
        },
        // 模块选项
        moduleOptions:{
            type:Array,
            default:()=>['模块A', '模块B', '模块C', '模块D', '模块E']
        }

    });

    const emit = defineEmits(['update:selectedPlatform','update:selectedModule','update:dateRange', 'search', 'reset']);

     //选择的平台名称
    const platformSelected = computed({
        get:()=>props.selectedPlatform,
        set:(value)=>emit('update:selectedPlatform',value)
    });

     //选择的模块名称
    const moduleSelected = computed({
        get:()=>props.selectedModule,
        set:(value)=>emit('update:selectedModule',value)
    });

    //选择的日期
    const selectedDateRange = computed({ 
        get() { return props.dateRange }, 
        set(value) { emit('update:dateRange', value) } 
    });

    // 加载数据
    const loadOperationData = ()=>{
        if(!platformSelected.value){
            alert('请选择搜索平台名称');
            return;
        }
        if(!moduleSelected.value){
            alert('请选择搜索模块名称');
            return;
        }
        if(!selectedDateRange.value.length){
             alert('请选择搜索起始日期');
             return;
        }
        emit('search',{
            selectedModule:moduleSelected.value,
            dateRange:selectedDateRange.value
        })
    };

    // 重置数据
    const resetOperationQuery= ()=>{
        //console.log('resetOperationQuery');
        platformSelected.value = '';
        moduleSelected.value = '';
        selectedDateRange.value = [];
        emit('reset');
    };

    onMounted(()=>{
    
    });

</script>

<style scoped>
    .el-form {
        min-width: 50%;
        margin: 20px;
        align-items: flex-end;
        align-content: center;
    }
    .span-container{
        display: flex;
        flex-wrap: wrap;
        gap: 20px;
        margin-bottom: 20px;
        align-items: flex-end;
    } 
    .form-item {
        width: 250px;
        flex: 1;
    }
</style>