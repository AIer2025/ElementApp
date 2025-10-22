import config from "../config";
import protobuf from "protobufjs";
import pako from "pako";
import axios from 'axios';
import ApiCache from "../store/index.js";

// 初始化 Protobuf
let protobufRoot = null;
let ByteArraysContainerMessage = null;

const protoDefinition = `syntax = "proto3";
message ByteArraysContainer {
  repeated bytes byteArrays = 1;
}`;

const initializeProtobuf = () => {
  try {
    protobufRoot = protobuf.parse(protoDefinition).root;
    ByteArraysContainerMessage = protobufRoot.lookupType("ByteArraysContainer");
  } catch (error) {
    console.error('初始化 Protobuf 失败:', error);
    throw error;
  }
};

// 确保在需要使用Protobuf之前初始化
initializeProtobuf();

// 解压缩数据 (使用pako库)
const decompressData = (compressedData) => {
  try {
    // 将Base64字符串转换为字节数组
    const binaryString = atob(compressedData);
    const bytes = new Uint8Array(binaryString.length);
    
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    
    // 使用pako进行解压缩
    const decompressed = pako.inflate(bytes, { to: 'string' });
    return decompressed;
  } 
  catch (error) {
    console.error('解压缩错误:', error);
    throw new Error('数据解压缩失败');
  }
};

// 解压并处理数据
function processData(byteArrays) {
  const results = [];
 
  byteArrays.forEach(item => {
    try {
      // 使用pako进行Deflate解压
      const decompressed = pako.inflate(item, { to: 'string' , raw: true});
      // 解析JSON数据
      const entity = JSON.parse(decompressed);
      results.push(entity);
    } catch (err) {
      console.error('处理数据条目时出错:', err);
    }
  });
  //console.log('processData',results);
  return results;
};

// Base64和Uint8Array之间的转换方法
function uint8ArrayToBase64(bytes) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return window.btoa(binary);
}

function base64ToUint8Array(base64) {
  const binary = window.atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

// Protobuf解码
function decodeProtobuf(buffer) {
  if (!buffer) {
    throw new Error('请先编码生成二进制数据或提供Base64编码的数据');
  }

  // 解码消息
  const message = ByteArraysContainerMessage.decode(buffer);
  
  // 转换为普通对象
  const decoded = ByteArraysContainerMessage.toObject(message, {
    longs: String,
    enums: String,
    bytes: Uint8Array,
  });

  return decoded;
}

// 获取运行数据
export async function GetOperationDataFromRemote(queryDto) {

    var data = ApiCache.get('runData');
    if(data){return data;}

    try {
      console.log('queryDto',queryDto);
      // 1. 准备请求数据
      const query = { 
        DatabaseName :'ModuleRunData',
        FlowId : '06c5bbfb_3623_4a4e_8170_fa89658a3eda',
        StartDate :null,
        EndDate:null
      };
      const requestData = JSON.stringify(query);
      console.log('requestData',requestData);
      // 2. 调用 API
      const response = await axios.post(`${config.url}api/DataTransferMongo/getMongoFile`, requestData, {
        headers: {
          'Content-Type': 'application/json'
        },
        responseType: 'arraybuffer' // 对于二进制数据
      });
      // 3. 处理响应
      if (response.status !== 200) {
        throw new Error(`API请求失败: ${response.status}`);
      }    
      // 4. 解析二进制响应
      // 注意：response.data是ArrayBuffer，我们需要将其转换为Uint8Array
      const uint8Array = new Uint8Array(response.data);
      const decodedData = decodeProtobuf(uint8Array);
      
      // 5. 处理解码后的数据（假设解码后的数据包含byteArrays字段，且每个byteArray是压缩过的数据）
      const tempList = processData(decodedData.byteArrays);
      
      console.debug('data', tempList);
      
      // 返回处理后的数据
      ApiCache.set('runData',tempList);
      return tempList;
    } 
    catch (error) {
      console.error('获取监控数据失败:', error);
      throw error;
    }
}

// 获取监控数据
export async function GetMonitorData(queryDto) {
  try {
      console.log('queryDto',queryDto);
      // 1. 准备请求数据
      const query = { 
        DatabaseName :'ModuleRunData',
        FlowId : '06c5bbfb_3623_4a4e_8170_fa89658a3eda',
        StartDate :null,
        EndDate:null
      };
      const requestData = JSON.stringify(query);
      console.log('requestData',requestData);
      // 2. 调用 API
      const response = await axios.post(`${config.url}api/DataTransferMongo/getMongoFile`, requestData, {
        headers: {
          'Content-Type': 'application/json'
        },
        responseType: 'arraybuffer' // 对于二进制数据
      });
      // 3. 处理响应
      if (response.status !== 200) {
        throw new Error(`API请求失败: ${response.status}`);
      }    
      // 4. 解析二进制响应
      // 注意：response.data是ArrayBuffer，我们需要将其转换为Uint8Array
      const uint8Array = new Uint8Array(response.data);
      const decodedData = decodeProtobuf(uint8Array);
      
      // 5. 处理解码后的数据（假设解码后的数据包含byteArrays字段，且每个byteArray是压缩过的数据）
      const tempList = processData(decodedData.byteArrays);
      
      console.debug('data', tempList);
      
      // 返回处理后的数据
      return tempList;
    } 
    catch (error) {
      console.error('获取监控数据失败:', error);
      throw error;
    }
}

// 获取精度数据
export async function GetPrecisionData(queryDto) {
  // 待实现
}

// 获取报警数据
export async function GetAlarmData(queryDto) {
  // 待实现
}