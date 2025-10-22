 import * as XLSX from 'xlsx';

export async function ExportExcel(headerMap,tableData,fileName = "exported-data") {
    // 第一行是表头
    const data = [Object.values(headerMap)];

    tableData.forEach(item => {
        const row = Object.keys(headerMap).map(key => item[key]);
        data.push(row);
    });

    // 将表格转换为工作簿对象
    const wb =  XLSX.utils.book_new();

    // 将数据数组转换为工作表
    //const ws = XLSX.utils.json_to_sheet(data);
    const ws = XLSX.utils.aoa_to_sheet(data);

    // 将工作表添加到工作簿
    XLSX.utils.book_append_sheet(wb, ws, "数据");

    // 生成Excel文件并下载
    const file = `${fileName}.xlsx`;
    XLSX.writeFile(wb, file);
}












