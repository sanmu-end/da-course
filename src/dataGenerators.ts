// src/dataGenerators.ts
// 完全在浏览器端运行，零后端依赖

export interface ProjectData {
  pythonCode: string;  // 用于在Pyodide中执行的Python代码
  description: string;  // 数据说明
}

// 项目1：咖啡销售数据
export const generateCoffeeSalesData = (): ProjectData => {
  const pythonCode = `
import pandas as pd
import numpy as np
from datetime import datetime, timedelta

# 生成咖啡销售数据
np.random.seed(42)
dates = pd.date_range(start='2026-04-01', end='2026-04-07', freq='D')
products = ['美式咖啡', '拿铁咖啡', '卡布奇诺', '摩卡', '冷萃咖啡']
sizes = ['中杯', '大杯', '超大杯']

data = []
for date in dates:
    for _ in range(np.random.randint(20, 41)):
        product = np.random.choice(products, p=[0.3, 0.35, 0.15, 0.1, 0.1])
        size = np.random.choice(sizes, p=[0.4, 0.45, 0.15])
        base_price = {'美式咖啡': 18, '拿铁咖啡': 28, '卡布奇诺': 26, '摩卡': 30, '冷萃咖啡': 25}
        size_multiplier = {'中杯': 1.0, '大杯': 1.3, '超大杯': 1.6}
        price = base_price[product] * size_multiplier[size]
        data.append([date.strftime('%Y-%m-%d'), product, size, round(price, 1)])

df = pd.DataFrame(data, columns=['日期', '商品名称', '杯型', '销售额(元)'])
print(f"✅ 数据已生成！共 {len(df)} 行")
print("前5行预览：")
print(df.head())
  `;
  
  return {
    pythonCode,
    description: '咖啡店一周销售数据（200行）'
  };
};