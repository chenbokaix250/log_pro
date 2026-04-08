# 日志分析报告

**生成时间**: 2026/4/9 00:22:15
**日志文件**: 1 份（1 辆车）
**筛查规则**: ANR日志筛查

## 统计总览

| 车辆ID | 日志文件 | 匹配条数 | ANR | DisplayPowerController | PowerManagerService | PMS | CPMS | 状态 |
|--------|----------|----------|-----|------------------------|---------------------|-----|------|------|
| V001 | 9509916a-e790-42ff-aefb-db92efd765c8_vehicle_V001.log | 4098 | 4098 | 0 | 0 | 0 | 0 | ✅ |

---

## 各车辆详细报告

### 车辆 V001 - 9509916a-e790-42ff-aefb-db92efd765c8_vehicle_V001.log

**基本信息**
- 日志行数: 36627 行
- 匹配条数: 4098 条
- 处理耗时: 65 ms

**问题分布**
- ANR: 4098 条

**匹配日志片段**
```
04-08 12:33:48.055  3110  3110 E ActivityManager: Reason: executing service PowerService
04-08 13:50:11.659  1068  1068 E ActivityManager: Reason: executing service SensorService
04-08 11:05:27.834  1174  1174 E ActivityManager: Reason: executing service LocationService
04-08 11:01:11.315  8586  8586 E ActivityManager: CPU usage: 46%
04-08 11:54:17.727  2387  2387 E ActivityManager: ANR in com.car.launcher
04-08 13:40:42.233  6020  6020 E ActivityManager: CPU usage: 59%
04-08 12:20:27.665  2383  2383 E ActivityManager: ANR in com.vehicle.service
04-08 11:50:18.626  5424  5424 E ActivityManager: CPU usage: 34%
04-08 12:00:14.275  7654  7654 E ActivityManager: Reason: executing service LocationService
04-08 14:31:44.212  3710  3710 W ActivityManager: ANR detected for com.android.systemui
04-08 11:15:44.374  4436  4436 W ActivityManager: ANR detected for com.vehicle.service
04-08 12:22:45.925  9765  9765 W ActivityManager: ANR detected for com.example.app
04-08 11:02:32.427  7257  7257 E ActivityManager: ANR in com.android.settings
04-08 11:15:44.598  3887  3887 E ActivityManager: ANR in com.example.app
04-08 13:38:17.705  2920  2920 E ActivityManager: Reason: executing service AudioService
04-08 12:19:56.864  6310  6310 E ActivityManager: ANR in com.vehicle.service
04-08 13:46:24.711  1651  1651 E ActivityManager: CPU usage: 29%
04-08 11:14:38.014  9994  9994 E ActivityManager: ANR in com.android.settings
04-08 13:37:13.507  5515  5515 E ActivityManager: ANR in com.android.settings
04-08 14:33:03.500  3545  3545 E ActivityManager: CPU usage: 24%
... 还有 4078 条匹配日志
```

---
