# 日志分析报告

**生成时间**: 2026/4/9 01:04:12
**日志文件**: 5 份（5 辆车）
**筛查规则**: ANR问题

## 统计总览

| 车辆ID | 日志文件 | 匹配条数 | ANR | DisplayPowerController | PowerManagerService | PMS | CPMS | 状态 |
|--------|----------|----------|-----|------------------------|---------------------|-----|------|------|
| V014 | 15e2a2b0-dd33-4a00-97b7-51c2c0788e2e_vehicle_V014.log | 4597 | 4597 | 0 | 0 | 0 | 0 | ✅ |
| V013 | 891e5cb7-74c7-470d-9dfd-86c5ca3e3302_vehicle_V013.log | 1606 | 1606 | 0 | 0 | 0 | 0 | ✅ |
| V012 | b4740b35-1548-4124-aceb-cd2fe0d8caa4_vehicle_V012.log | 3287 | 3287 | 0 | 0 | 0 | 0 | ✅ |
| V011 | 8b2f9479-e5bf-432d-bb13-4a1a1e881edf_vehicle_V011.log | 2676 | 2676 | 0 | 0 | 0 | 0 | ✅ |
| V010 | fe01abd0-fd9d-4dd9-8606-50de4130a8a0_vehicle_V010.log | 6621 | 6621 | 0 | 0 | 0 | 0 | ✅ |

---

## 各车辆详细报告

### 车辆 V014 - 15e2a2b0-dd33-4a00-97b7-51c2c0788e2e_vehicle_V014.log

**基本信息**
- 日志行数: 39796 行
- 匹配条数: 4597 条
- 处理耗时: 199 ms

**问题分布**
- ANR: 4597 条

**匹配日志片段**
```
04-08 09:17:34.426  6861  6861 W ActivityManager: ANR detected for com.vehicle.service
04-08 11:26:20.203  7410  7410 W ActivityManager: ANR detected for com.example.app
04-08 10:13:33.107  7942  7942 E ActivityManager: ANR in com.android.systemui
04-08 08:11:18.216  3791  3791 E ActivityManager: Reason: executing service SensorService
04-08 11:31:33.197  1900  1900 E ActivityManager: CPU usage: 66%
04-08 10:04:53.489  1348  1348 E ActivityManager: ANR in com.example.app
04-08 10:25:22.539  2415  2415 E ActivityManager: Reason: executing service SensorService
04-08 09:54:36.647  7502  7502 E ActivityManager: CPU usage: 64%
04-08 08:25:13.637  5511  5511 E ActivityManager: CPU usage: 8%
04-08 09:50:54.983  5365  5365 E ActivityManager: Reason: executing service LocationService
04-08 09:16:29.473  6379  6379 E ActivityManager: Reason: executing service AudioService
04-08 11:46:28.384  6506  6506 E ActivityManager: Reason: executing service SensorService
04-08 11:31:48.991  5755  5755 E ActivityManager: ANR in com.vehicle.service
04-08 10:10:20.727  7957  7957 E ActivityManager: Reason: executing service SensorService
04-08 10:39:47.465  2455  2455 E ActivityManager: CPU usage: 43%
04-08 08:37:10.348  7888  7888 E ActivityManager: ANR in com.vehicle.service
04-08 10:27:00.254  4923  4923 W ActivityManager: ANR detected for com.vehicle.service
04-08 08:30:03.769  7705  7705 E ActivityManager: ANR in com.example.app
04-08 08:33:32.740  2006  2006 W ActivityManager: ANR detected for com.car.launcher
04-08 11:03:17.833  5603  5603 W ActivityManager: ANR detected for com.car.launcher
... 还有 4577 条匹配日志
```

---

### 车辆 V013 - 891e5cb7-74c7-470d-9dfd-86c5ca3e3302_vehicle_V013.log

**基本信息**
- 日志行数: 14492 行
- 匹配条数: 1606 条
- 处理耗时: 111 ms

**问题分布**
- ANR: 1606 条

**匹配日志片段**
```
04-08 15:27:41.925  2347  2347 W ActivityManager: ANR detected for com.android.settings
04-08 14:12:26.582  8780  8780 E ActivityManager: Reason: executing service AudioService
04-08 13:16:22.614  8747  8747 E ActivityManager: CPU usage: 35%
04-08 14:33:39.276  9191  9191 W ActivityManager: ANR detected for com.example.app
04-08 16:08:27.091  1247  1247 E ActivityManager: ANR in com.android.settings
04-08 13:57:51.958  7730  7730 E ActivityManager: Reason: executing service PowerService
04-08 14:49:27.861  4922  4922 E ActivityManager: ANR in com.car.launcher
04-08 14:26:41.719  1036  1036 W ActivityManager: ANR detected for com.vehicle.service
04-08 14:22:07.062  8176  8176 E ActivityManager: CPU usage: 90%
04-08 16:38:30.279  5378  5378 E ActivityManager: ANR in com.vehicle.service
04-08 16:23:58.418  9732  9732 W ActivityManager: ANR detected for com.android.systemui
04-08 15:20:23.572  6391  6391 E ActivityManager: ANR in com.example.app
04-08 16:03:46.931  7656  7656 E ActivityManager: Reason: executing service AudioService
04-08 14:41:23.653  2639  2639 E ActivityManager: CPU usage: 1%
04-08 14:06:57.789  8762  8762 E ActivityManager: ANR in com.car.launcher
04-08 14:34:15.645  3829  3829 E ActivityManager: CPU usage: 94%
04-08 16:23:37.291  4597  4597 E ActivityManager: Reason: executing service LocationService
04-08 13:49:37.652  8630  8630 E ActivityManager: ANR in com.vehicle.service
04-08 14:21:29.328  2231  2231 W ActivityManager: ANR detected for com.example.app
04-08 14:29:21.244  3176  3176 W ActivityManager: ANR detected for com.example.app
... 还有 1586 条匹配日志
```

---

### 车辆 V012 - b4740b35-1548-4124-aceb-cd2fe0d8caa4_vehicle_V012.log

**基本信息**
- 日志行数: 30295 行
- 匹配条数: 3287 条
- 处理耗时: 180 ms

**问题分布**
- ANR: 3287 条

**匹配日志片段**
```
04-08 22:58:32.319  1101  1101 E ActivityManager: CPU usage: 35%
04-08 22:23:06.592  6518  6518 E ActivityManager: CPU usage: 26%
04-08 22:33:56.067  5873  5873 E ActivityManager: ANR in com.example.app
04-08 22:22:36.869  9607  9607 E ActivityManager: ANR in com.android.systemui
04-08 20:18:08.159  5127  5127 E ActivityManager: Reason: executing service LocationService
04-08 22:19:07.091  3716  3716 W ActivityManager: ANR detected for com.car.launcher
04-08 19:07:03.198  2765  2765 E ActivityManager: Reason: executing service LocationService
04-08 21:58:57.155  7799  7799 E ActivityManager: CPU usage: 99%
04-08 21:38:55.370  7650  7650 E ActivityManager: Reason: executing service AudioService
04-08 21:02:11.772  4403  4403 W ActivityManager: ANR detected for com.example.app
04-08 19:58:27.961  6566  6566 E ActivityManager: CPU usage: 52%
04-08 22:07:20.223  2332  2332 E ActivityManager: ANR in com.android.systemui
04-08 22:40:01.974  3489  3489 E ActivityManager: Reason: executing service PowerService
04-08 20:02:53.373  5023  5023 E ActivityManager: ANR in com.example.app
04-08 22:52:44.692  3182  3182 W ActivityManager: ANR detected for com.car.launcher
04-08 20:24:56.345  8161  8161 E ActivityManager: Reason: executing service AudioService
04-08 19:42:23.810  1764  1764 E ActivityManager: CPU usage: 1%
04-08 22:24:36.095  9353  9353 E ActivityManager: CPU usage: 23%
04-08 21:19:57.578  8194  8194 E ActivityManager: ANR in com.vehicle.service
04-08 19:54:48.561  5717  5717 E ActivityManager: ANR in com.example.app
... 还有 3267 条匹配日志
```

---

### 车辆 V011 - 8b2f9479-e5bf-432d-bb13-4a1a1e881edf_vehicle_V011.log

**基本信息**
- 日志行数: 24137 行
- 匹配条数: 2676 条
- 处理耗时: 157 ms

**问题分布**
- ANR: 2676 条

**匹配日志片段**
```
04-08 17:24:58.435  1514  1514 E ActivityManager: Reason: executing service PowerService
04-08 15:03:26.640  6751  6751 E ActivityManager: CPU usage: 76%
04-08 17:30:56.897  3452  3452 E ActivityManager: Reason: executing service SensorService
04-08 16:53:17.296  7694  7694 E ActivityManager: CPU usage: 61%
04-08 14:43:51.209  2119  2119 W ActivityManager: ANR detected for com.vehicle.service
04-08 17:33:52.867  9022  9022 E ActivityManager: CPU usage: 57%
04-08 17:39:19.209  6614  6614 E ActivityManager: Reason: executing service AudioService
04-08 15:17:18.802  3826  3826 E ActivityManager: CPU usage: 63%
04-08 15:28:43.937  4492  4492 E ActivityManager: ANR in com.android.settings
04-08 15:00:29.724  9667  9667 E ActivityManager: Reason: executing service PowerService
04-08 16:37:48.260  9915  9915 W ActivityManager: ANR detected for com.example.app
04-08 14:00:32.237  3127  3127 W ActivityManager: ANR detected for com.car.launcher
04-08 15:50:23.055  7749  7749 E ActivityManager: ANR in com.car.launcher
04-08 14:50:04.364  8869  8869 E ActivityManager: CPU usage: 66%
04-08 15:55:02.787  7094  7094 E ActivityManager: ANR in com.android.systemui
04-08 16:49:42.759  4476  4476 W ActivityManager: ANR detected for com.android.settings
04-08 14:04:25.452  6125  6125 W ActivityManager: ANR detected for com.android.settings
04-08 17:24:43.736  6530  6530 E ActivityManager: Reason: executing service AudioService
04-08 14:24:17.544  6211  6211 E ActivityManager: Reason: executing service PowerService
04-08 16:54:29.537  5083  5083 E ActivityManager: CPU usage: 18%
... 还有 2656 条匹配日志
```

---

### 车辆 V010 - fe01abd0-fd9d-4dd9-8606-50de4130a8a0_vehicle_V010.log

**基本信息**
- 日志行数: 59990 行
- 匹配条数: 6621 条
- 处理耗时: 227 ms

**问题分布**
- ANR: 6621 条

**匹配日志片段**
```
04-08 19:10:23.911  4664  4664 W ActivityManager: ANR detected for com.example.app
04-08 18:47:28.875  7058  7058 W ActivityManager: ANR detected for com.android.settings
04-08 20:16:06.022  3465  3465 W ActivityManager: ANR detected for com.android.settings
04-08 21:07:33.812  1398  1398 E ActivityManager: ANR in com.android.settings
04-08 18:24:43.876  5085  5085 E ActivityManager: Reason: executing service AudioService
04-08 18:25:43.407  9156  9156 E ActivityManager: CPU usage: 49%
04-08 20:53:54.225  8078  8078 E ActivityManager: CPU usage: 84%
04-08 19:50:58.573  3243  3243 E ActivityManager: CPU usage: 70%
04-08 20:28:47.172  6769  6769 E ActivityManager: CPU usage: 10%
04-08 18:31:10.498  3383  3383 E ActivityManager: Reason: executing service LocationService
04-08 20:52:53.288  2726  2726 E ActivityManager: ANR in com.android.settings
04-08 20:56:17.569  5303  5303 E ActivityManager: CPU usage: 28%
04-08 18:21:02.145  4084  4084 E ActivityManager: ANR in com.vehicle.service
04-08 21:06:48.575  8121  8121 E ActivityManager: ANR in com.vehicle.service
04-08 20:27:52.165  3334  3334 E ActivityManager: Reason: executing service SensorService
04-08 18:36:32.384  8712  8712 E ActivityManager: CPU usage: 34%
04-08 21:40:50.535  6429  6429 W ActivityManager: ANR detected for com.android.systemui
04-08 18:17:25.200  2094  2094 W ActivityManager: ANR detected for com.android.systemui
04-08 18:54:28.452  7486  7486 E ActivityManager: ANR in com.example.app
04-08 20:18:53.850  9604  9604 E ActivityManager: ANR in com.car.launcher
... 还有 6601 条匹配日志
```

---
