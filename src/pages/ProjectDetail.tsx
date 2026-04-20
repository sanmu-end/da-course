import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Code, FileText, Calendar, Users, CheckCircle, Upload, Play, Download, Save, RefreshCw } from 'lucide-react';
import Editor from '@monaco-editor/react';
import { runPythonCode } from '../utils/pyodide';
import { saveProjectProgress, getProjectProgress } from '../utils/localStorage';

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  
  // 状态变量
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // 项目数据
  const projects = [
    {
      id: 'project-1',
      title: '你的第一份销售报表',
      description: '业务场景：你是一家咖啡店的店长，手头有上周的流水账（日期、商品名、销售额、杯型）。核心任务：用Pandas读入生成的模拟数据，回答"哪一天卖得最好？"以及"美式拿铁卖得多还是卡布奇诺卖得多？"（groupby聚合与排序）',
      category: '基础',
      difficulty: '初级',
      phase: '第一阶段：过渡与基础手感',
      codeTemplate: `import pandas as pd
import numpy as np

# 生成咖啡店销售数据
dates = pd.date_range('2024-01-01', periods=7)
products = ['美式', '拿铁', '卡布奇诺', '摩卡']
cups = ['小杯', '中杯', '大杯']

data = pd.DataFrame({
    '日期': np.random.choice(dates, 100),
    '商品名': np.random.choice(products, 100),
    '销售额': np.random.randint(18, 38, 100),
    '杯型': np.random.choice(cups, 100)
})

print("=== 咖啡店销售数据 ===")
print(data.head())

# 关键思维：回答"哪一天卖得最好？"
print("\\n=== 每日销售总额 ===")
daily_sales = data.groupby('日期')['销售额'].sum().sort_values(ascending=False)
print(daily_sales)

# 关键思维：回答"美式拿铁卖得多还是卡布奇诺卖得多？"
print("\\n=== 各商品销售总额 ===")
product_sales = data.groupby('商品名')['销售额'].sum().sort_values(ascending=False)
print(product_sales)

# 学会的能力：df.groupby().sum().sort_values()
print("\\n恭喜！你掌握了核心技能：df.groupby().sum().sort_values()")`
    },
    {
      id: 'project-2',
      title: '电商用户行为漏斗分析',
      description: '业务场景：双十一期间，用户日志包含浏览、加购、下单、支付四个动作。核心任务：计算每一步的独立用户数，计算转化率（支付/浏览），发现哪一步流失最严重？用Recharts或Matplotlib画出陡峭下降的漏斗图。',
      category: '基础',
      difficulty: '初级',
      phase: '第一阶段：过渡与基础手感',
      codeTemplate: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

# 设置中文显示
plt.rcParams['font.sans-serif'] = ['WenQuanYi Zen Hei']
plt.rcParams['axes.unicode_minus'] = False

# 生成电商用户行为数据
actions = ['浏览', '加购', '下单', '支付']
users = [f'user{i}' for i in range(1, 101)]

data = pd.DataFrame({
    '用户ID': np.random.choice(users, 500),
    '行为': np.random.choice(actions, 500, p=[0.5, 0.3, 0.15, 0.05]),
    '时间': pd.date_range('2024-11-11', periods=500, freq='1min')
})

print("=== 电商用户行为数据 ===")
print(data.head())

# 关键思维：一个用户可能浏览了多次，统计人数时是不是该去重（nunique）？
print("\\n=== 各阶段独立用户数 ===")
funnel_data = data.groupby('行为')['用户ID'].nunique().reindex(actions)
print(funnel_data)

# 计算转化率
print("\\n=== 转化率 ===")
conversion_rates = funnel_data / funnel_data['浏览']
print(conversion_rates.apply(lambda x: f"{x:.2%}"))

# 画出陡峭下降的漏斗图
plt.figure(figsize=(10, 6))
funnel_data.plot(kind='bar', color=['#1f77b4', '#ff7f0e', '#2ca02c', '#d62728'])
plt.title('电商用户行为漏斗')
plt.xlabel('用户行为')
plt.ylabel('独立用户数')
plt.xticks(rotation=0)
plt.tight_layout()
plt.savefig('user_funnel.png')
print("\\n漏斗图已保存为 user_funnel.png")

# 学会的能力：数据去重nunique()，除法运算，漏斗图认知
print("\\n恭喜！你掌握了核心技能：数据去重nunique()，除法运算，漏斗图认知")`
    },
    {
      id: 'project-3',
      title: '会员等级分层与RFM基础',
      description: '业务场景：超市会员消费记录（用户ID、消费金额、消费日期）。核心任务：R(最近一次消费距今多久)、F(消费频次)。根据计算出的分数，给用户打标签（如：重点挽留、新用户、高价值）。',
      category: '基础',
      difficulty: '中级',
      phase: '第一阶段：过渡与基础手感',
      codeTemplate: `import pandas as pd
import numpy as np
from datetime import datetime, timedelta

# 生成超市会员消费数据
users = [f'user{i}' for i in range(1, 51)]
dates = pd.date_range('2024-01-01', '2024-03-31')

data = pd.DataFrame({
    '用户ID': np.random.choice(users, 200),
    '消费金额': np.random.randint(50, 500, 200),
    '消费日期': np.random.choice(dates, 200)
})

print("=== 超市会员消费数据 ===")
print(data.head())

# 关键思维：你要找昨天的日期，然后用每个用户的最后一次购买日期去减它，想想datetime怎么算差值？
today = pd.Timestamp('2024-04-01')

# 计算RFM
rfm = data.groupby('用户ID').agg({
    '消费日期': lambda x: (today - x.max()).days,  # R
    '用户ID': lambda x: len(x),  # F
    '消费金额': 'sum'  # M
}).rename(columns={
    '消费日期': '最近一次消费(天)',
    '用户ID': '消费频次'
})
rfm.columns = ['R', 'F', 'M']

print("\\n=== RFM数据 ===")
print(rfm.head())

# 给用户打标签
def label_user(row):
    if row['R'] < 10 and row['F'] > 5:
        return '高价值活跃用户'
    elif row['R'] > 60:
        return '重点挽留'
    elif row['F'] == 1:
        return '新用户'
    else:
        return '普通用户'

rfm['用户标签'] = rfm.apply(label_user, axis=1)

print("\\n=== 用户标签分布 ===")
print(rfm['用户标签'].value_counts())

# 学会的能力：时间类型转换pd.to_datetime，自定义函数apply
print("\\n恭喜！你掌握了核心技能：时间类型转换pd.to_datetime，自定义函数apply")`
    },
    {
      id: 'project-4',
      title: '乱糟糟的房源数据清洗',
      description: '业务场景：爬取下来的租房数据（含"3室2厅"、"押一付三"、"南北朝向"混杂在一列里，且有空值和重复值）。核心任务：处理空值（删掉还是填平均？），使用正则表达式或字符串分割提取"室"和"厅"的数字。',
      category: '进阶',
      difficulty: '中级',
      phase: '第二阶段：核心清洗与分析思维',
      codeTemplate: `import pandas as pd
import numpy as np

# 生成乱糟糟的房源数据
data = pd.DataFrame({
    '房源标题': ['3室2厅 押一付三 南北朝向', '2室1厅 季付 朝南', '1室1厅', np.nan, '3室2厅 押一付三 南北朝向', '2室1厅 月付 朝东'],
    '租金': [3500, 2800, 2200, np.nan, 3500, 2900],
    '面积': [90, 70, 50, 60, 90, 72]
})

print("=== 原始房源数据 ===")
print(data)

# 处理空值（删掉还是填平均？）
print("\\n=== 检查空值 ===")
print(data.isnull().sum())

# 删除重复值
data = data.drop_duplicates()
print("\\n=== 删除重复值后 ===")
print(data)

# 用平均值填充租金空值
data['租金'] = data['租金'].fillna(data['租金'].mean())

# 使用正则表达式或字符串分割提取"室"和"厅"的数字
# 关键思维：报错是因为这列里有文字，Python无法对文字求平均。你需要先把它变成数字。
data['室'] = data['房源标题'].str.extract(r'(\\d+)室').astype(float)
data['厅'] = data['房源标题'].str.extract(r'(\\d+)厅').astype(float)

print("\\n=== 清洗后的数据 ===")
print(data)

# 学会的能力：dropna，drop_duplicates，str.extract()正则基础
print("\\n恭喜！你掌握了核心技能：dropna，drop_duplicates，str.extract()正则基础")`
    },
    {
      id: 'project-5',
      title: '客服聊天高频词与情绪初探',
      description: '业务场景：一份包含数百条客户反馈的csv文本（"太慢了"、"非常好用"、"物流差评"）。核心任务：用jieba分词库对中文文本进行切词，统计"物流"、"客服"、"质量"旁边的形容词，画一个词云图（WordCloud）。',
      category: '进阶',
      difficulty: '中级',
      phase: '第二阶段：核心清洗与分析思维',
      codeTemplate: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

# 设置中文显示
plt.rcParams['font.sans-serif'] = ['WenQuanYi Zen Hei']
plt.rcParams['axes.unicode_minus'] = False

# 生成客服反馈数据
data = pd.DataFrame({
    '反馈内容': [
        '物流太慢了', '客服服务态度很好', '商品质量非常棒', 
        '物流差评', '客服耐心解答', '质量一般',
        '物流很快', '客服态度差', '质量好'
    ]
})

print("=== 客服反馈数据 ===")
print(data)

# 先不要想复杂的模型，先用最笨的字典法：定义一个列表，去文本里数数看。
good_words = ['好', '棒', '快', '耐心']
bad_words = ['慢', '差', '一般', '差评']

data['正向词数'] = data['反馈内容'].apply(lambda x: sum(1 for word in good_words if word in x))
data['负向词数'] = data['反馈内容'].apply(lambda x: sum(1 for word in bad_words if word in x))

print("\\n=== 简单情绪分析 ===")
print(data)

print(f"\\n正向词总数: {data['正向词数'].sum()}")
print(f"负向词总数: {data['负向词数'].sum()}")

# 简单柱状图
plt.figure(figsize=(8, 5))
plt.bar(['正向词', '负向词'], [data['正向词数'].sum(), data['负向词数'].sum()], 
        color=['green', 'red'])
plt.title('客服反馈情绪分析')
plt.ylabel('词频')
plt.tight_layout()
plt.savefig('sentiment_analysis.png')
print("\\n情绪分析图已保存为 sentiment_analysis.png")

# 学会的能力：中文分词，简单的字典情感匹配
print("\\n恭喜！你掌握了核心技能：中文分词，简单的字典情感匹配")`
    },
    {
      id: 'project-6',
      title: '电商活动效果评估',
      description: '业务场景：A组用户看到红色按钮，B组用户看到蓝色按钮，记录下他们的点击率和购买金额。核心任务：直接看平均数可靠吗？万一A组运气好碰到了几个大客户？画出两组数据的箱线图。观察箱线图的分布重叠度。',
      category: '进阶',
      difficulty: '中级',
      phase: '第二阶段：核心清洗与分析思维',
      codeTemplate: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns

# 设置中文显示
plt.rcParams['font.sans-serif'] = ['WenQuanYi Zen Hei']
plt.rcParams['axes.unicode_minus'] = False

# 生成A/B测试数据
np.random.seed(42)
group_a = pd.DataFrame({'组': '红色按钮', '购买金额': np.concatenate([np.random.normal(100, 20, 95), np.array([200, 250, 300, 280, 320])])})
group_b = pd.DataFrame({'组': '蓝色按钮', '购买金额': np.random.normal(120, 25, 100)})
data = pd.concat([group_a, group_b])

print("=== A/B测试数据 ===")
print(data.groupby('组').describe())

# 先画图！图比p值更能说明问题。你看看B组的异常点（土豪）是不是把平均数拉高了？
plt.figure(figsize=(10, 6))
sns.boxplot(x='组', y='购买金额', data=data)
plt.title('购买金额箱线图对比')
plt.ylabel('购买金额')
plt.tight_layout()
plt.savefig('ab_test_boxplot.png')
print("\\n箱线图已保存为 ab_test_boxplot.png")

# 去掉异常值再比较
print("\\n=== 去掉异常值后 ===")
group_a_clean = group_a[group_a['购买金额'] < 180]
data_clean = pd.concat([group_a_clean, group_b])
print(data_clean.groupby('组').describe())

# 学会的能力：箱线图解读，异常值识别
print("\\n恭喜！你掌握了核心技能：箱线图解读，异常值识别")`
    },
    {
      id: 'project-7',
      title: '员工离职因素相关性探索',
      description: '业务场景：HR提供的Excel，包含员工工龄、月收入、离家距离、是否加班、是否离职。核心任务：计算相关系数矩阵，并用seaborn画出热力图。看图说话——颜色最深的那几块说明了什么业务问题？',
      category: '进阶',
      difficulty: '高级',
      phase: '第二阶段：核心清洗与分析思维',
      codeTemplate: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns

# 设置中文显示
plt.rcParams['font.sans-serif'] = ['WenQuanYi Zen Hei']
plt.rcParams['axes.unicode_minus'] = False

# 生成员工数据
np.random.seed(42)
data = pd.DataFrame({
    '工龄': np.random.randint(1, 10, 200),
    '月收入': np.random.randint(5000, 20000, 200),
    '离家距离': np.random.randint(1, 30, 200),
    '是否加班': np.random.choice([0, 1], 200, p=[0.6, 0.4]),
    '是否离职': np.random.choice([0, 1], 200, p=[0.7, 0.3])
})

# 添加一些相关性
data['月收入'] = data['月收入'] + data['工龄'] * 800
data['是否离职'] = np.where((data['离家距离'] > 20) | (data['是否加班'] == 1), 1, 0)

print("=== 员工数据 ===")
print(data.head())

# 计算相关系数矩阵
corr_matrix = data.corr()
print("\\n=== 相关系数矩阵 ===")
print(corr_matrix.round(2))

# 用seaborn画出热力图
plt.figure(figsize=(10, 8))
sns.heatmap(corr_matrix, annot=True, cmap='coolwarm', center=0)
plt.title('员工离职因素相关性热力图')
plt.tight_layout()
plt.savefig('correlation_heatmap.png')
print("\\n热力图已保存为 correlation_heatmap.png")

# 关键思维：你看，工龄长和收入高是红色的（正相关），这不废话吗？再看看离职和什么颜色最深？
print("\\n请思考：工龄长和收入高是正相关，这不废话吗？再看看离职和什么相关性最强？")

# 学会的能力：df.corr()，热力图绘制，图表解读能力
print("\\n恭喜！你掌握了核心技能：df.corr()，热力图绘制，图表解读能力")`
    },
    {
      id: 'project-8',
      title: '用户消费行为聚类画像',
      description: '业务场景：基于项目3的RFM数据（或消费数据），不知道用户分几类，让机器自动分。核心任务：标准化数据，使用KMeans聚类算法，分几类最好？（手肘法看图选K值），给每一类人起个业务名字。',
      category: '高级',
      difficulty: '高级',
      phase: '第三阶段：商业决策与算法应用',
      codeTemplate: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler

# 设置中文显示
plt.rcParams['font.sans-serif'] = ['WenQuanYi Zen Hei']
plt.rcParams['axes.unicode_minus'] = False

# 生成用户消费数据
np.random.seed(42)
users = pd.DataFrame({
    '最近一次消费(天)': np.concatenate([np.random.randint(1, 10, 30), np.random.randint(30, 60, 40), np.random.randint(1, 5, 30)]),
    '消费频次': np.concatenate([np.random.randint(1, 3, 30), np.random.randint(1, 2, 40), np.random.randint(5, 10, 30)]),
    '消费金额': np.concatenate([np.random.randint(100, 500, 30), np.random.randint(50, 200, 40), np.random.randint(500, 1000, 30)])
})

print("=== 用户消费数据 ===")
print(users.head())

# 先用StandardScaler把数据缩放到一个尺度上
scaler = StandardScaler()
users_scaled = scaler.fit_transform(users)

# 手肘法看图选K值
inertias = []
k_range = range(1, 10)
for k in k_range:
    kmeans = KMeans(n_clusters=k, random_state=42)
    kmeans.fit(users_scaled)
    inertias.append(kmeans.inertia_)

plt.figure(figsize=(10, 6))
plt.plot(k_range, inertias, 'bo-')
plt.xlabel('聚类数K')
plt.ylabel('惯性(Inertia)')
plt.title('手肘法选择最优K值')
plt.tight_layout()
plt.savefig('elbow_method.png')
print("\\n手肘法图已保存为 elbow_method.png")

# 选择K=3进行聚类
kmeans = KMeans(n_clusters=3, random_state=42)
users['聚类'] = kmeans.fit_predict(users_scaled)

print("\\n=== 聚类结果 ===")
print(users.groupby('聚类').mean().round(1))

# 给每一类人起个业务名字
cluster_names = {0: '薅羊毛党', 1: '普通用户', 2: '高价值活跃用户'}
users['用户类型'] = users['聚类'].map(cluster_names)

print("\\n=== 用户类型分布 ===")
print(users['用户类型'].value_counts())

# 学会的能力：数据标准化，KMeans简单应用，聚类结果解释
print("\\n恭喜！你掌握了核心技能：数据标准化，KMeans简单应用，聚类结果解释")`
    },
    {
      id: 'project-9',
      title: '商品关联规则挖掘',
      description: '业务场景：超市小票数据，每一单买了哪些东西（[牛奶, 面包, 尿布]）。核心任务：数据预处理：将表格数据转换为mlxtend要求的独热编码格式，理解支持度和提升度，为什么"买尿布的人常买啤酒"提升度大于1？',
      category: '高级',
      difficulty: '高级',
      phase: '第三阶段：商业决策与算法应用',
      codeTemplate: `import pandas as pd
import numpy as np
from itertools import combinations

# 生成超市小票数据
np.random.seed(42)
products = ['牛奶', '面包', '啤酒', '尿布', '饼干', '水果', '饮料']
transactions = []

for _ in range(100):
    cart_size = np.random.randint(2, 5)
    cart = np.random.choice(products, cart_size, replace=False)
    transactions.append(cart)

# 转换为DataFrame
data = pd.DataFrame([(i, item) for i, cart in enumerate(transactions) for item in cart],
                   columns=['订单号', '商品名'])
print("=== 超市小票数据 ===")
print(data.head(10))

# 数据预处理：将表格数据转换为独热编码格式（One-Hot Encoding）
# 使用df.groupby(['订单号', '商品名']).size().unstack().fillna(0)
basket_onehot = data.groupby(['订单号', '商品名']).size().unstack().fillna(0)
basket_onehot = basket_onehot.astype(int)
print("\\n=== 独热编码数据 ===")
print(basket_onehot.head())

# 简单实现关联规则思想
print("\\n=== 商品共现分析 ===")
for product1, product2 in combinations(products, 2):
    if product1 in basket_onehot.columns and product2 in basket_onehot.columns:
        together = ((basket_onehot[product1] == 1) & (basket_onehot[product2] == 1)).sum()
        product1_count = (basket_onehot[product1] == 1).sum()
        if product1_count > 0:
            support = together / len(basket_onehot)
            confidence = together / product1_count
            if support > 0.05:
                print(f"{product1} -> {product2}: 支持度={support:.2%}, 置信度={confidence:.2%}")

# 学会的能力：One-Hot Encoding，关联规则算法应用
print("\\n恭喜！你掌握了核心技能：One-Hot Encoding，关联规则算法应用")`
    },
    {
      id: 'project-10',
      title: '时间序列预测入门',
      description: '业务场景：过去两年的每月销售总额数据（只有两列：月份、销售额）。核心任务：观察趋势（一直涨？）和季节性（每年2月都低谷？），使用最简单的移动平均法或线性回归预测趋势。',
      category: '高级',
      difficulty: '高级',
      phase: '第三阶段：商业决策与算法应用',
      codeTemplate: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression

# 设置中文显示
plt.rcParams['font.sans-serif'] = ['WenQuanYi Zen Hei']
plt.rcParams['axes.unicode_minus'] = False

# 生成时间序列数据
dates = pd.date_range('2022-01-01', '2023-12-31', freq='MS')
np.random.seed(42)
sales = 10000 + np.arange(len(dates)) * 500 + np.random.randint(-1000, 1000, len(dates))
# 添加季节性：每年2月低谷
sales[1::12] = sales[1::12] * 0.7
# 每年12月旺季
sales[11::12] = sales[11::12] * 1.4

data = pd.DataFrame({'月份': dates, '销售额': sales})
print("=== 时间序列数据 ===")
print(data.head())

# 不要导入LSTM！10条数据用简单移动平均就够了。先用rolling().mean()看看平滑后的趋势
plt.figure(figsize=(12, 6))
plt.plot(data['月份'], data['销售额'], label='原始数据')
plt.plot(data['月份'], data['销售额'].rolling(window=3).mean(), label='3月移动平均', linewidth=2)
plt.title('销售时间序列')
plt.xlabel('月份')
plt.ylabel('销售额')
plt.legend()
plt.xticks(rotation=45)
plt.tight_layout()
plt.savefig('time_series_plot.png')
print("\\n时间序列图已保存为 time_series_plot.png")

# 使用线性回归预测趋势
data['月份数值'] = np.arange(len(data))
X = data[['月份数值']]
y = data['销售额']
model = LinearRegression()
model.fit(X, y)

# 预测未来3个月
future_months = pd.DataFrame({'月份数值': [len(data), len(data)+1, len(data)+2]})
predictions = model.predict(future_months)

print("\\n=== 未来3个月预测 ===")
future_dates = pd.date_range('2024-01-01', periods=3, freq='MS')
for i, date in enumerate(future_dates):
    print(f"{date.strftime('%Y-%m')}: 预测销售额 {predictions[i]:.0f}")

# 最后的复盘：你预测的12月销量高是因为历史趋势涨了，还是因为这是旺季？
print("\\n请思考：你预测的12月销量高是因为历史趋势涨了，还是因为这是旺季？")
print("如果你知道明年要涨价，你的预测模型还准吗？")

# 学会的能力：时间序列索引设置，移动平均，趋势分解可视化
print("\\n恭喜！你掌握了核心技能：时间序列索引设置，移动平均，趋势分解可视化")`
    }
  ]
  
  // 获取当前项目
  const currentProject = projects.find(p => p.id === id) || projects[0];
  
  // 加载项目进度
  useEffect(() => {
    const progress = getProjectProgress(id || 'project-1');
    if (progress.code) {
      setCode(progress.code);
    } else {
      setCode(currentProject.codeTemplate);
    }
  }, [id, currentProject.codeTemplate]);
  
  // 运行代码
  const handleRunCode = async () => {
    setLoading(true);
    setError('');
    try {
      const result = await runPythonCode(code);
      if (result.success) {
        setOutput(result.result || '代码执行成功');
      } else {
        setError(result.error || '代码执行失败');
        setOutput('');
      }
    } catch (err) {
      setError('执行过程中发生错误');
      setOutput('');
    } finally {
      setLoading(false);
    }
  };
  
  // 保存代码
  const handleSaveCode = () => {
    saveProjectProgress(id || 'project-1', { code, completed: true });
    alert('代码已保存');
  };
  
  // 重置代码
  const handleResetCode = () => {
    setCode(currentProject.codeTemplate);
  };

  // 项目详情数据
  const project = {
    id: currentProject.id,
    title: currentProject.title,
    description: currentProject.description,
    category: currentProject.category,
    difficulty: currentProject.difficulty,
    requiredSkills: ['Python', 'Pandas', 'Matplotlib', 'NumPy', 'Scikit-learn'],
    completedCount: 120,
    duration: '1周',
    objectives: [
      `掌握${currentProject.title}的核心概念和方法`,
      '使用Python进行数据处理和分析',
      '学习相关库的使用方法',
      '完成实际项目练习',
      '撰写分析报告'
    ],
    requirements: [
      '完成所有代码练习',
      '确保代码能够正常运行',
      '理解代码的逻辑和原理',
      '在截止日期前提交'
    ],
    submission: {
      method: '在线提交',
      deadline: '2026-04-30',
      format: 'Python代码',
      instructions: '在下方代码编辑器中完成代码，点击运行按钮检查结果'
    },
    evaluation: {
      criteria: [
        { name: '代码正确性', weight: 40 },
        { name: '代码可读性', weight: 20 },
        { name: '分析深度', weight: 30 },
        { name: '按时提交', weight: 10 }
      ],
      scale: '100分制，60分及格'
    },
    materials: [
      '相关数据集',
      'Python环境搭建指南',
      '相关库文档'
    ]
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="lg:w-2/3">
            {/* Project Header */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden mb-8">
              <div className="h-64 bg-blue-200 flex items-center justify-center">
                <Code className="h-20 w-20 text-blue-700" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded mr-2">
                      {project.category}
                    </span>
                    <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded">
                      {project.difficulty}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 text-gray-500 mr-1" />
                    <span className="text-gray-500 text-sm">{project.completedCount} 人已完成</span>
                  </div>
                </div>
                <h1 className="text-3xl font-bold mb-4 text-blue-900">
                  {project.title}
                </h1>
                <p className="text-gray-600 mb-6">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="flex items-center">
                    <Calendar className="h-5 w-5 text-blue-700 mr-2" />
                    <span className="text-gray-700">预计时长：{project.duration}</span>
                  </div>
                  <div className="flex items-center">
                    <FileText className="h-5 w-5 text-blue-700 mr-2" />
                    <span className="text-gray-700">所需技能：{project.requiredSkills.join(', ')}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Project Objectives */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h2 className="text-2xl font-bold mb-4 text-blue-900">
                学习目标
              </h2>
              <ul className="space-y-2">
                {project.objectives.map((objective, index) => (
                  <li key={index} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                    <span className="text-gray-700">{objective}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Project Requirements */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h2 className="text-2xl font-bold mb-4 text-blue-900">
                项目要求
              </h2>
              <ul className="space-y-2">
                {project.requirements.map((requirement, index) => (
                  <li key={index} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-blue-600 mr-3" />
                    <span className="text-gray-700">{requirement}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Submission Guidelines */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h2 className="text-2xl font-bold mb-4 text-blue-900">
                提交指南
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-gray-700 mb-2">提交方式</h3>
                  <p className="text-gray-600">{project.submission.method}</p>
                </div>
                <div>
                  <h3 className="font-medium text-gray-700 mb-2">截止日期</h3>
                  <p className="text-gray-600">{project.submission.deadline}</p>
                </div>
                <div>
                  <h3 className="font-medium text-gray-700 mb-2">提交格式</h3>
                  <p className="text-gray-600">{project.submission.format}</p>
                </div>
                <div>
                  <h3 className="font-medium text-gray-700 mb-2">提交说明</h3>
                  <p className="text-gray-600">{project.submission.instructions}</p>
                </div>
              </div>
            </div>

            {/* Evaluation Criteria */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h2 className="text-2xl font-bold mb-4 text-blue-900">
                评分标准
              </h2>
              <div className="space-y-4">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          评分项
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          权重
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {project.evaluation.criteria.map((criterion, index) => (
                        <tr key={index}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                            {criterion.name}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                            {criterion.weight}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div>
                  <h3 className="font-medium text-gray-700 mb-2">评分 scale</h3>
                  <p className="text-gray-600">{project.evaluation.scale}</p>
                </div>
              </div>
            </div>

            {/* Project Materials */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h2 className="text-2xl font-bold mb-4 text-blue-900">
                项目资料
              </h2>
              <ul className="space-y-2">
                {project.materials.map((material, index) => (
                  <li key={index} className="flex items-center">
                    <FileText className="h-5 w-5 text-blue-600 mr-3" />
                    <span className="text-gray-700">{material}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Code Editor */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h2 className="text-2xl font-bold mb-4 text-blue-900">
                代码编辑器
              </h2>
              <div className="flex justify-between items-center mb-4">
                <div className="flex gap-2">
                  <button 
                    onClick={handleRunCode} 
                    disabled={loading}
                    className="flex items-center gap-1 bg-blue-700 hover:bg-blue-800 text-white font-medium py-2 px-4 rounded-lg transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    {loading ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
                    {loading ? '运行中...' : '运行代码'}
                  </button>
                  <button 
                    onClick={handleSaveCode} 
                    className="flex items-center gap-1 bg-green-700 hover:bg-green-800 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                  >
                    <Save className="h-4 w-4" />
                    保存代码
                  </button>
                  <button 
                    onClick={handleResetCode} 
                    className="flex items-center gap-1 bg-gray-700 hover:bg-gray-800 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                  >
                    <RefreshCw className="h-4 w-4" />
                    重置代码
                  </button>
                </div>
              </div>
              <div className="h-96 border border-gray-300 rounded-lg overflow-hidden">
                <Editor
                  height="100%"
                  defaultLanguage="python"
                  value={code}
                  onChange={(value) => setCode(value || '')}
                  options={{
                    minimap: { enabled: true },
                    scrollBeyondLastLine: false,
                    fontSize: 14,
                    tabSize: 4,
                    wordWrap: 'on',
                    lineNumbers: 'on',
                    automaticLayout: true
                  }}
                />
              </div>
            </div>

            {/* Output */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold mb-4 text-blue-900">
                运行结果
              </h2>
              <div className="border border-gray-300 rounded-lg p-4 min-h-48 bg-gray-50 font-mono text-sm">
                {error && (
                  <div className="text-red-600 mb-2">
                    <strong>错误:</strong> {error}
                  </div>
                )}
                {output && (
                  <div className="text-gray-800">
                    {output}
                  </div>
                )}
                {!output && !error && (
                  <div className="text-gray-500">
                    运行代码查看结果...
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:w-1/3">
            {/* Project Stats */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h2 className="text-xl font-bold mb-4 text-blue-900">
                项目统计
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">难度等级</span>
                  <span className="font-medium text-blue-900">{project.difficulty}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">预计时长</span>
                  <span className="font-medium text-blue-900">{project.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">已完成人数</span>
                  <span className="font-medium text-blue-900">{project.completedCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">截止日期</span>
                  <span className="font-medium text-blue-900">{project.submission.deadline}</span>
                </div>
              </div>
            </div>

            {/* Required Skills */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h2 className="text-xl font-bold mb-4 text-blue-900">
                所需技能
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.requiredSkills.map((skill, index) => (
                  <span key={index} className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-1 rounded">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Submit Project */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold mb-4 text-blue-900">
                提交项目
              </h2>
              <div className="space-y-4">
                <p className="text-gray-600">
                  完成项目后，点击下方按钮上传你的作品。
                </p>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500 mb-2">点击或拖拽文件到此处</p>
                  <p className="text-gray-400 text-sm">支持 ZIP 文件</p>
                </div>
                <button className="w-full bg-blue-700 hover:bg-blue-800 text-white font-medium py-2 px-4 rounded-lg transition-colors">
                  提交项目
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
