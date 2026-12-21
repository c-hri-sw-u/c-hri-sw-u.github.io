# 地图语义实验

> 历史实验，本文的锚点匹配只在评分页用于对照。现行 Local MDS 使用 project-map.py 生成的距离，见 [Lab 地图维护规范](lab-map.md)。

在开发服务器的 /lab/b/scores#embedding 或 /lab/a/scores#embedding 选择作品，切换两种锚点。表内以箭头表示人工评分 → 模型预测，青色数字表示跨轴或形状变化。图中虚线表示预备项。实际坐标以未避让的原始分数为准。

## 复现

在项目根目录使用 Node 22.12+、Python、NumPy、sentence-transformers 和已缓存的 sentence-transformers/all-MiniLM-L6-v2。修改精简卡、参选范围或锚点后运行：

```sh
HF_HUB_OFFLINE=1 TOKENIZERS_PARALLELISM=false python scripts/embed-map.py
```

脚本只读取本机模型。输出 src/data/map-embedding.json，每个项目每轮保存 10 组余弦相似度，每组按 0 到 4 排列。评分页取每组最大值的档位，用 map-scores.ts 原函数计算坐标与形状。原始锚点来自评分细则，扩写版在 scripts/map-anchors.json。卡片字段与维度对应关系见脚本。State 不参与定位，填充和倾斜沿用人工值。

## 首次运行

14 件地图作品和 2 件预备项都计入比较。人工分是参照，并非经独立标注验证的真值。扩写句子参考了第一轮问题，部分措辞也改变了锚点含义，两轮差别体现参照文本的影响，不能作为独立测试集上的准确率。

| 参照文本 | 跨象限 | 换形状 | 横轴平均绝对差 | 纵轴平均绝对差 |
|---|---:|---:|---:|---:|
| 原短语 | 6 | 14 | 0.262 | 0.269 |
| 扩写句子 | 5 | 4 | 0.232 | 0.118 |

扩写版中，Risee、Lino、Lifeo 从 Grounded 移到 Speculative，Playground OS 反向移动。Bread Reader 两轴均跨线，构成被判为纯软件。Space Self Log 从现成设备变成软件，Hill Making 和 Vive Towers 从空间变成物件。

建议保留人工地图。优先检查横轴中有关需求、时间和社会条件的推断，以及受设计对象和交付媒介混淆影响的项目。相似度衡量语句接近程度，无法直接验证一个主张是否符合事实。
