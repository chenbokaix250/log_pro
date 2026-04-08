# 日志分析报告

**生成时间**: 2026/4/9 00:55:30
**日志文件**: 6 份（6 辆车）
**筛查规则**: CPU使用率过高

## 统计总览

| 车辆ID | 日志文件 | 匹配条数 | ANR | DisplayPowerController | PowerManagerService | PMS | CPMS | 状态 |
|--------|----------|----------|-----|------------------------|---------------------|-----|------|------|
| V015 | 2f4ed316-6791-4765-a4e3-ca840ce16f93_vehicle_V015.log | 4320 | 4320 | 0 | 0 | 0 | 0 | ✅ |
| V014 | a3f5f41d-44b0-484b-9307-29d10ab2754e_vehicle_V014.log | 3494 | 3494 | 0 | 0 | 0 | 0 | ✅ |
| V013 | 9c8e86df-8824-48fe-a74e-a3749acd8667_vehicle_V013.log | 1215 | 1215 | 0 | 0 | 0 | 0 | ✅ |
| V012 | e07ecfaf-8119-4c74-bedc-0ae95e0410d4_vehicle_V012.log | 2506 | 2506 | 0 | 0 | 0 | 0 | ✅ |
| V011 | 2c5b3cdb-f53f-4f6e-8148-3267d576af04_vehicle_V011.log | 1981 | 1981 | 0 | 0 | 0 | 0 | ✅ |
| V010 | 71ad8f62-499e-40e8-ada6-d9551a9cdfa3_vehicle_V010.log | 5007 | 5007 | 0 | 0 | 0 | 0 | ✅ |

---

## 各车辆详细报告

### 车辆 V015 - 2f4ed316-6791-4765-a4e3-ca840ce16f93_vehicle_V015.log

**基本信息**
- 日志行数: 50510 行
- 匹配条数: 4320 条
- 处理耗时: 258 ms

**问题分布**
- ANR: 4320 条

**匹配日志片段**
```
04-08 14:07:19.069  7759  7759 E ActivityManager: ANR in com.android.systemui
04-08 11:20:54.211  3750  3750 E ActivityManager: ANR in com.android.settings
04-08 14:50:56.047  1841  1841 E ActivityManager: Reason: executing service SensorService
04-08 13:12:11.571  5123  5123 E ActivityManager: CPU usage: 77%
04-08 11:14:38.206  3618  3618 E ActivityManager: ANR in com.example.app
04-08 11:57:08.589  2182  2182 E ActivityManager: ANR in com.example.app
04-08 14:17:26.858  2181  2181 E ActivityManager: Reason: executing service AudioService
04-08 13:35:51.908  8258  8258 E ActivityManager: CPU usage: 69%
04-08 13:50:19.362  6991  6991 E ActivityManager: Reason: executing service LocationService
04-08 14:19:40.141  8298  8298 E ActivityManager: Reason: executing service LocationService
04-08 12:15:46.482  1260  1260 E ActivityManager: Reason: executing service SensorService
04-08 13:42:11.806  3727  3727 E ActivityManager: CPU usage: 62%
04-08 11:46:27.658  4094  4094 E ActivityManager: ANR in com.example.app
04-08 11:03:49.073  8229  8229 E ActivityManager: CPU usage: 93%
04-08 13:12:40.522  2039  2039 E ActivityManager: CPU usage: 48%
04-08 12:56:43.452  2008  2008 E ActivityManager: ANR in com.android.systemui
04-08 11:07:24.251  7698  7698 E ActivityManager: CPU usage: 36%
04-08 14:23:40.315  4601  4601 E ActivityManager: Reason: executing service PowerService
04-08 12:49:57.528  2839  2839 E ActivityManager: ANR in com.car.launcher
04-08 13:06:25.066  7033  7033 E ActivityManager: ANR in com.car.launcher
... 还有 4300 条匹配日志
```

---

### 车辆 V014 - a3f5f41d-44b0-484b-9307-29d10ab2754e_vehicle_V014.log

**基本信息**
- 日志行数: 39796 行
- 匹配条数: 3494 条
- 处理耗时: 231 ms

**问题分布**
- ANR: 3494 条

**匹配日志片段**
```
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
04-08 08:30:03.769  7705  7705 E ActivityManager: ANR in com.example.app
04-08 10:30:09.725  8014  8014 E ActivityManager: CPU usage: 21%
04-08 11:40:56.979  4690  4690 E ActivityManager: ANR in com.example.app
04-08 11:45:49.399  3891  3891 E ActivityManager: Reason: executing service PowerService
04-08 11:03:06.902  3416  3416 E ActivityManager: CPU usage: 6%
04-08 10:22:42.963  6642  6642 E ActivityManager: CPU usage: 8%
... 还有 3474 条匹配日志
```

---

### 车辆 V013 - 9c8e86df-8824-48fe-a74e-a3749acd8667_vehicle_V013.log

**基本信息**
- 日志行数: 14492 行
- 匹配条数: 1215 条
- 处理耗时: 101 ms

**问题分布**
- ANR: 1215 条

**匹配日志片段**
```
04-08 14:12:26.582  8780  8780 E ActivityManager: Reason: executing service AudioService
04-08 13:16:22.614  8747  8747 E ActivityManager: CPU usage: 35%
04-08 16:08:27.091  1247  1247 E ActivityManager: ANR in com.android.settings
04-08 13:57:51.958  7730  7730 E ActivityManager: Reason: executing service PowerService
04-08 14:49:27.861  4922  4922 E ActivityManager: ANR in com.car.launcher
04-08 14:22:07.062  8176  8176 E ActivityManager: CPU usage: 90%
04-08 16:38:30.279  5378  5378 E ActivityManager: ANR in com.vehicle.service
04-08 15:20:23.572  6391  6391 E ActivityManager: ANR in com.example.app
04-08 16:03:46.931  7656  7656 E ActivityManager: Reason: executing service AudioService
04-08 14:41:23.653  2639  2639 E ActivityManager: CPU usage: 1%
04-08 14:06:57.789  8762  8762 E ActivityManager: ANR in com.car.launcher
04-08 14:34:15.645  3829  3829 E ActivityManager: CPU usage: 94%
04-08 16:23:37.291  4597  4597 E ActivityManager: Reason: executing service LocationService
04-08 13:49:37.652  8630  8630 E ActivityManager: ANR in com.vehicle.service
04-08 14:33:33.615  2125  2125 E ActivityManager: Reason: executing service LocationService
04-08 13:12:04.555  9319  9319 E ActivityManager: CPU usage: 16%
04-08 15:19:41.075  7596  7596 E ActivityManager: Reason: executing service LocationService
04-08 14:25:53.794  5338  5338 E ActivityManager: CPU usage: 5%
04-08 14:38:16.762  3167  3167 E ActivityManager: CPU usage: 32%
04-08 14:18:27.726  2742  2742 E ActivityManager: CPU usage: 17%
... 还有 1195 条匹配日志
```

---

### 车辆 V012 - e07ecfaf-8119-4c74-bedc-0ae95e0410d4_vehicle_V012.log

**基本信息**
- 日志行数: 30295 行
- 匹配条数: 2506 条
- 处理耗时: 192 ms

**问题分布**
- ANR: 2506 条

**匹配日志片段**
```
04-08 22:58:32.319  1101  1101 E ActivityManager: CPU usage: 35%
04-08 22:23:06.592  6518  6518 E ActivityManager: CPU usage: 26%
04-08 22:33:56.067  5873  5873 E ActivityManager: ANR in com.example.app
04-08 22:22:36.869  9607  9607 E ActivityManager: ANR in com.android.systemui
04-08 20:18:08.159  5127  5127 E ActivityManager: Reason: executing service LocationService
04-08 19:07:03.198  2765  2765 E ActivityManager: Reason: executing service LocationService
04-08 21:58:57.155  7799  7799 E ActivityManager: CPU usage: 99%
04-08 21:38:55.370  7650  7650 E ActivityManager: Reason: executing service AudioService
04-08 19:58:27.961  6566  6566 E ActivityManager: CPU usage: 52%
04-08 22:07:20.223  2332  2332 E ActivityManager: ANR in com.android.systemui
04-08 22:40:01.974  3489  3489 E ActivityManager: Reason: executing service PowerService
04-08 20:02:53.373  5023  5023 E ActivityManager: ANR in com.example.app
04-08 20:24:56.345  8161  8161 E ActivityManager: Reason: executing service AudioService
04-08 19:42:23.810  1764  1764 E ActivityManager: CPU usage: 1%
04-08 22:24:36.095  9353  9353 E ActivityManager: CPU usage: 23%
04-08 21:19:57.578  8194  8194 E ActivityManager: ANR in com.vehicle.service
04-08 19:54:48.561  5717  5717 E ActivityManager: ANR in com.example.app
04-08 21:37:38.186  3671  3671 E ActivityManager: Reason: executing service PowerService
04-08 19:54:37.524  3266  3266 E ActivityManager: Reason: executing service PowerService
04-08 19:12:14.355  1953  1953 E ActivityManager: Reason: executing service AudioService
... 还有 2486 条匹配日志
```

---

### 车辆 V011 - 2c5b3cdb-f53f-4f6e-8148-3267d576af04_vehicle_V011.log

**基本信息**
- 日志行数: 24137 行
- 匹配条数: 1981 条
- 处理耗时: 159 ms

**问题分布**
- ANR: 1981 条

**匹配日志片段**
```
04-08 17:24:58.435  1514  1514 E ActivityManager: Reason: executing service PowerService
04-08 15:03:26.640  6751  6751 E ActivityManager: CPU usage: 76%
04-08 17:30:56.897  3452  3452 E ActivityManager: Reason: executing service SensorService
04-08 16:53:17.296  7694  7694 E ActivityManager: CPU usage: 61%
04-08 17:33:52.867  9022  9022 E ActivityManager: CPU usage: 57%
04-08 17:39:19.209  6614  6614 E ActivityManager: Reason: executing service AudioService
04-08 15:17:18.802  3826  3826 E ActivityManager: CPU usage: 63%
04-08 15:28:43.937  4492  4492 E ActivityManager: ANR in com.android.settings
04-08 15:00:29.724  9667  9667 E ActivityManager: Reason: executing service PowerService
04-08 15:50:23.055  7749  7749 E ActivityManager: ANR in com.car.launcher
04-08 14:50:04.364  8869  8869 E ActivityManager: CPU usage: 66%
04-08 15:55:02.787  7094  7094 E ActivityManager: ANR in com.android.systemui
04-08 17:24:43.736  6530  6530 E ActivityManager: Reason: executing service AudioService
04-08 14:24:17.544  6211  6211 E ActivityManager: Reason: executing service PowerService
04-08 16:54:29.537  5083  5083 E ActivityManager: CPU usage: 18%
04-08 15:55:19.005  8194  8194 E ActivityManager: CPU usage: 58%
04-08 17:12:16.735  3568  3568 E ActivityManager: ANR in com.example.app
04-08 16:10:50.080  8700  8700 E ActivityManager: Reason: executing service AudioService
04-08 15:24:49.401  3979  3979 E ActivityManager: ANR in com.android.systemui
04-08 14:32:01.653  2042  2042 E ActivityManager: ANR in com.example.app
... 还有 1961 条匹配日志
```

---

### 车辆 V010 - 71ad8f62-499e-40e8-ada6-d9551a9cdfa3_vehicle_V010.log

**基本信息**
- 日志行数: 59990 行
- 匹配条数: 5007 条
- 处理耗时: 193 ms

**问题分布**
- ANR: 5007 条

**匹配日志片段**
```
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
04-08 18:54:28.452  7486  7486 E ActivityManager: ANR in com.example.app
04-08 20:18:53.850  9604  9604 E ActivityManager: ANR in com.car.launcher
04-08 19:29:00.347  4863  4863 E ActivityManager: ANR in com.example.app
04-08 20:56:49.103  5426  5426 E ActivityManager: ANR in com.android.systemui
04-08 19:05:47.778  1898  1898 E ActivityManager: Reason: executing service PowerService
04-08 21:40:57.009  6672  6672 E ActivityManager: Reason: executing service LocationService
04-08 19:37:54.215  5319  5319 E ActivityManager: Reason: executing service LocationService
... 还有 4987 条匹配日志
```

---
