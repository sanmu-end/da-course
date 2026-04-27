import { loadPyodide } from 'pyodide';

// 全局Pyodide实例
let pyodide: any = null;

// 初始化Pyodide，预装所需库
export async function initPyodide() {
  if (pyodide) return pyodide;
  try {
    console.log('开始加载Pyodide');
    pyodide = await loadPyodide({
      indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.25.1/full/'
    });
    console.log('Pyodide加载成功');
    
    // 预装核心库
    console.log('开始加载Python库');
    await pyodide.loadPackage([
      'pandas', 'numpy'
    ]);
    console.log('Python库加载成功');
    
    return pyodide;
  } catch (error: any) {
    console.error('Pyodide初始化详细错误:', error);
    console.error('错误类型:', typeof error);
    console.error('错误构造函数:', error?.constructor?.name);
    console.error('错误栈:', error?.stack);
    throw new Error('Pyodide初始化失败: ' + (error.message || String(error)));
  }
}

// 运行Python代码
export async function runPythonCode(code: string, csvData?: string) {
  try {
    console.log('开始初始化Pyodide');
    const py = await initPyodide();
    console.log('Pyodide初始化成功');
    
    try {
      // 捕获标准输出
      console.log('设置标准输出捕获');
      py.runPython(`
        import sys
        from io import StringIO
        _old_stdout = sys.stdout
        _buffer = StringIO()
        sys.stdout = _buffer
      `);
      
      // 如果有CSV数据，先加载数据
      if (csvData) {
        console.log('开始加载CSV数据');
        // 安全地将CSV数据传递给Python
        py.globals.set('csv_data_string', csvData);
        
        py.runPython(`
          import pandas as pd
          from io import StringIO
          
          csv_data = csv_data_string
          df = pd.read_csv(StringIO(csv_data))
          print('数据已成功加载到DataFrame df中')
        `);
        console.log('CSV数据加载完成');
      }
      
      // 执行用户代码
      console.log('开始执行Python代码');
      console.log('代码内容:', code.substring(0, 200) + '...');
      console.log('代码长度:', code.length, '字符');
      
      try {
        await py.runPythonAsync(code);
        console.log('Python代码执行成功');
      } catch (exec_error: any) {
        console.error('Python代码执行详细错误:', exec_error);
        console.error('错误类型:', typeof exec_error);
        console.error('错误构造函数:', exec_error?.constructor?.name);
        console.error('错误信息:', exec_error?.message);
        console.error('错误栈:', exec_error?.stack);
        throw exec_error;
      }
      
      // 获取输出并恢复标准输出
      console.log('获取执行结果');
      py.runPython(`
        _output = _buffer.getvalue()
        sys.stdout = _old_stdout
      `);
      
      const output = py.globals.get('_output');
      console.log('执行结果:', output);
      return { success: true, result: output };
    } catch (error: any) {
      // 恢复标准输出
      try {
        py.runPython(`
          sys.stdout = _old_stdout
        `);
      } catch (e) {
        console.error('恢复标准输出失败:', e);
      }
      console.error('Python代码执行错误:', error);
      console.error('错误类型:', typeof error);
      console.error('错误构造函数:', error?.constructor?.name);
      console.error('错误信息:', error?.message);
      console.error('错误栈:', error?.stack);
      return { success: false, error: error.message || String(error) || '未知错误' };
    }
  } catch (error: any) {
    console.error('Pyodide初始化错误:', error);
    return { success: false, error: 'Pyodide初始化失败: ' + (error.message || String(error)) };
  }
}
