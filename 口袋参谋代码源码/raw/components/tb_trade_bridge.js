// TB Trade 桥接脚本 - 暴露必要的全局变量
// 这个脚本在 index.js 和 app.js 之间加载，用于将库暴露到全局作用域

(function() {
    'use strict';
    
    console.log('[TB Trade Bridge] 开始检查和暴露全局变量...');
    
    // 检查并暴露 XLSX
    if (typeof window.XLSX === 'undefined') {
        // 尝试从 ExcelJS 获取
        if (typeof window.ExcelJS !== 'undefined') {
            window.XLSX = window.ExcelJS;
            console.log('[TB Trade Bridge] ✅ XLSX 已从 ExcelJS 暴露');
        } else {
            console.error('[TB Trade Bridge] ❌ XLSX/ExcelJS 未找到，app.js 可能会报错');
        }
    } else {
        console.log('[TB Trade Bridge] ✅ XLSX 已存在');
    }
    
    // 检查其他必需的全局变量
    var requiredGlobals = {
        'ExcelJS': 'Excel 处理库',
        '_': 'Lodash 工具库', 
        'axios': 'HTTP 请求库',
        'numeral': '数字格式化库',
        'JSZip': 'ZIP 压缩库',
        'moment': '日期处理库'
    };
    
    var missingLibs = [];
    
    for (var name in requiredGlobals) {
        if (typeof window[name] !== 'undefined') {
            console.log('[TB Trade Bridge] ✅ ' + name + ' (' + requiredGlobals[name] + ') 已存在');
        } else {
            console.warn('[TB Trade Bridge] ⚠️ ' + name + ' (' + requiredGlobals[name] + ') 未找到');
            missingLibs.push(name);
        }
    }
    
    if (missingLibs.length > 0) {
        console.warn('[TB Trade Bridge] ⚠️ 缺少以下库: ' + missingLibs.join(', '));
        console.warn('[TB Trade Bridge] 提示: 这些库可能需要在 coreLibraries 或 localScripts 中添加');
    }
    
    console.log('[TB Trade Bridge] 桥接检查完成');
})();
