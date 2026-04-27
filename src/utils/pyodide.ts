import { loadPyodide } from 'pyodide';

// 全局Pyodide实例
let pyodide: any = null;

// 初始化Pyodide，预装所需库
export async function initPyodide() {
  if (pyodide) return pyodide;
  pyodide = await loadPyodide({
    indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/'
  });
  // 预装核心库
  await pyodide.loadPackage([
    'pandas', 'numpy', 'matplotlib', 'seaborn', 'scikit-learn', 'mlxtend'
  ]);
  // 配置matplotlib，使其在前端渲染
  pyodide.runPython(`
    import matplotlib.pyplot as plt
    plt.rcParams['font.sans-serif'] = ['WenQuanYi Zen Hei']
    plt.ioff()
  `);
  return pyodide;
}

// 运行Python代码
export async function runPythonCode(code: string) {
  const py = await initPyodide();
  try {
    // 捕获标准输出
    py.runPython(`
      import sys
      from io import StringIO
      _old_stdout = sys.stdout
      _buffer = StringIO()
      sys.stdout = _buffer
    `);
    
    // 执行用户代码
    await py.runPythonAsync(code);
    
    // 获取输出并恢复标准输出
    py.runPython(`
      _output = _buffer.getvalue()
      sys.stdout = _old_stdout
    `);
    
    const output = py.globals.get('_output');
    return { success: true, result: output };
  } catch (error: any) {
    // 恢复标准输出
    try {
      py.runPython(`
        sys.stdout = _old_stdout
      `);
    } catch {}
    return { success: false, error: error.message };
  }
}
