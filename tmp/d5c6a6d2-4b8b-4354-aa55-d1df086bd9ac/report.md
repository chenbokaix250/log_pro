# 日志分析报告

**生成时间**: 2026/4/9 00:39:07
**日志文件**: 15 份（15 辆车）
**筛查规则**: 高CPU使用率检测

## 统计总览

| 车辆ID | 日志文件 | 匹配条数 | ANR | DisplayPowerController | PowerManagerService | PMS | CPMS | 状态 |
|--------|----------|----------|-----|------------------------|---------------------|-----|------|------|
| V015 | 75943f60-5587-4cf3-93c2-43bca8501c23_vehicle_V015.log | 4320 | 4320 | 0 | 0 | 0 | 0 | ✅ |
| V014 | 3edbf0e0-7641-4d09-8dec-36cbbcc3e728_vehicle_V014.log | 3494 | 3494 | 0 | 0 | 0 | 0 | ✅ |
| V013 | e7d215c7-b50a-4035-86ae-78f6907e2dc5_vehicle_V013.log | 1215 | 1215 | 0 | 0 | 0 | 0 | ✅ |
| V012 | f3c2a589-6abc-486d-bd57-03cceb0acb57_vehicle_V012.log | 2506 | 2506 | 0 | 0 | 0 | 0 | ✅ |
| V011 | 60cad985-21d6-41c9-a21f-3dd3187c77ae_vehicle_V011.log | 1981 | 1981 | 0 | 0 | 0 | 0 | ✅ |
| V010 | 19f46800-0cbc-4476-8934-17b2551284b2_vehicle_V010.log | 5007 | 5007 | 0 | 0 | 0 | 0 | ✅ |
| V009 | 06c949d1-4a4f-4491-adbe-472171c6bcab_vehicle_V009.log | 4989 | 4989 | 0 | 0 | 0 | 0 | ✅ |
| V008 | 44be0f86-bb37-4697-85ea-d8250674b162_vehicle_V008.log | 2166 | 2166 | 0 | 0 | 0 | 0 | ✅ |
| V007 | 3b747292-9916-4288-adf0-42fa0bcd49ef_vehicle_V007.log | 3677 | 3677 | 0 | 0 | 0 | 0 | ✅ |
| V006 | 949158d0-7225-4326-8434-b08206fec84c_vehicle_V006.log | 4911 | 4911 | 0 | 0 | 0 | 0 | ✅ |
| V005 | a35a37a3-02dd-4b0e-ba0e-cbf39a93755f_vehicle_V005.log | 2622 | 2622 | 0 | 0 | 0 | 0 | ✅ |
| V004 | bec8b21d-fd4c-472d-a1ac-5981974b8a15_vehicle_V004.log | 4185 | 4185 | 0 | 0 | 0 | 0 | ✅ |
| V003 | 65a3c1f7-8119-4450-8a70-f08085c5b1f7_vehicle_V003.log | 2140 | 2140 | 0 | 0 | 0 | 0 | ✅ |
| V002 | 1ab64858-f5c4-416c-bfdc-1252e70498fc_vehicle_V002.log | 1604 | 1604 | 0 | 0 | 0 | 0 | ✅ |
| V001 | f9993552-6a7c-45d4-bb85-6cdfe5cba231_vehicle_V001.log | 3086 | 3086 | 0 | 0 | 0 | 0 | ✅ |

---

## 各车辆详细报告

### 车辆 V015 - 75943f60-5587-4cf3-93c2-43bca8501c23_vehicle_V015.log

**基本信息**
- 日志行数: 50510 行
- 匹配条数: 4320 条
- 处理耗时: 347 ms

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

### 车辆 V014 - 3edbf0e0-7641-4d09-8dec-36cbbcc3e728_vehicle_V014.log

**基本信息**
- 日志行数: 39796 行
- 匹配条数: 3494 条
- 处理耗时: 291 ms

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

### 车辆 V013 - e7d215c7-b50a-4035-86ae-78f6907e2dc5_vehicle_V013.log

**基本信息**
- 日志行数: 14492 行
- 匹配条数: 1215 条
- 处理耗时: 147 ms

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

### 车辆 V012 - f3c2a589-6abc-486d-bd57-03cceb0acb57_vehicle_V012.log

**基本信息**
- 日志行数: 30295 行
- 匹配条数: 2506 条
- 处理耗时: 231 ms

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

### 车辆 V011 - 60cad985-21d6-41c9-a21f-3dd3187c77ae_vehicle_V011.log

**基本信息**
- 日志行数: 24137 行
- 匹配条数: 1981 条
- 处理耗时: 201 ms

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

### 车辆 V010 - 19f46800-0cbc-4476-8934-17b2551284b2_vehicle_V010.log

**基本信息**
- 日志行数: 59990 行
- 匹配条数: 5007 条
- 处理耗时: 385 ms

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

### 车辆 V009 - 06c949d1-4a4f-4491-adbe-472171c6bcab_vehicle_V009.log

**基本信息**
- 日志行数: 59792 行
- 匹配条数: 4989 条
- 处理耗时: 394 ms

**问题分布**
- ANR: 4989 条

**匹配日志片段**
```
04-08 18:44:38.231  4519  4519 E ActivityManager: CPU usage: 78%
04-08 19:33:26.866  5666  5666 E ActivityManager: ANR in com.car.launcher
04-08 18:33:25.647  4281  4281 E ActivityManager: Reason: executing service AudioService
04-08 17:09:59.695  1524  1524 E ActivityManager: CPU usage: 34%
04-08 20:27:35.421  6738  6738 E ActivityManager: Reason: executing service PowerService
04-08 17:19:04.330  3655  3655 E ActivityManager: ANR in com.vehicle.service
04-08 19:48:08.405  5926  5926 E ActivityManager: Reason: executing service PowerService
04-08 18:02:55.332  8103  8103 E ActivityManager: Reason: executing service SensorService
04-08 19:16:15.503  8129  8129 E ActivityManager: Reason: executing service PowerService
04-08 17:20:55.426  1933  1933 E ActivityManager: ANR in com.car.launcher
04-08 20:01:22.464  9525  9525 E ActivityManager: CPU usage: 94%
04-08 17:33:57.763  6631  6631 E ActivityManager: ANR in com.android.systemui
04-08 18:43:50.436  6942  6942 E ActivityManager: Reason: executing service SensorService
04-08 20:47:08.784  8927  8927 E ActivityManager: CPU usage: 78%
04-08 17:34:16.495  5721  5721 E ActivityManager: ANR in com.vehicle.service
04-08 19:36:53.790  2016  2016 E ActivityManager: CPU usage: 39%
04-08 17:14:30.159  3794  3794 E ActivityManager: ANR in com.car.launcher
04-08 18:09:26.722  6415  6415 E ActivityManager: CPU usage: 21%
04-08 17:23:57.439  2375  2375 E ActivityManager: Reason: executing service AudioService
04-08 20:02:47.392  1074  1074 E ActivityManager: CPU usage: 36%
... 还有 4969 条匹配日志
```

---

### 车辆 V008 - 44be0f86-bb37-4697-85ea-d8250674b162_vehicle_V008.log

**基本信息**
- 日志行数: 25098 行
- 匹配条数: 2166 条
- 处理耗时: 165 ms

**问题分布**
- ANR: 2166 条

**匹配日志片段**
```
04-08 12:15:36.041  6979  6979 E ActivityManager: Reason: executing service PowerService
04-08 11:45:54.436  6471  6471 E ActivityManager: CPU usage: 15%
04-08 11:27:25.084  1695  1695 E ActivityManager: CPU usage: 35%
04-08 12:54:30.429  6828  6828 E ActivityManager: CPU usage: 9%
04-08 13:59:24.117  9755  9755 E ActivityManager: Reason: executing service AudioService
04-08 12:54:24.833  1638  1638 E ActivityManager: CPU usage: 0%
04-08 12:20:04.103  3746  3746 E ActivityManager: CPU usage: 98%
04-08 13:34:09.551  4718  4718 E ActivityManager: CPU usage: 56%
04-08 11:08:51.631  8976  8976 E ActivityManager: ANR in com.android.systemui
04-08 12:09:29.594  4864  4864 E ActivityManager: CPU usage: 8%
04-08 11:25:24.919  7433  7433 E ActivityManager: ANR in com.car.launcher
04-08 12:15:39.489  3692  3692 E ActivityManager: CPU usage: 54%
04-08 10:40:44.804  5841  5841 E ActivityManager: ANR in com.car.launcher
04-08 11:06:48.725  4475  4475 E ActivityManager: ANR in com.vehicle.service
04-08 11:10:10.323  7828  7828 E ActivityManager: Reason: executing service LocationService
04-08 12:08:31.690  8807  8807 E ActivityManager: CPU usage: 39%
04-08 11:48:21.871  7651  7651 E ActivityManager: ANR in com.example.app
04-08 10:06:37.190  7415  7415 E ActivityManager: Reason: executing service PowerService
04-08 12:52:38.872  9837  9837 E ActivityManager: Reason: executing service AudioService
04-08 10:00:27.698  6607  6607 E ActivityManager: ANR in com.car.launcher
... 还有 2146 条匹配日志
```

---

### 车辆 V007 - 3b747292-9916-4288-adf0-42fa0bcd49ef_vehicle_V007.log

**基本信息**
- 日志行数: 44749 行
- 匹配条数: 3677 条
- 处理耗时: 309 ms

**问题分布**
- ANR: 3677 条

**匹配日志片段**
```
04-08 11:59:35.944  7855  7855 E ActivityManager: CPU usage: 29%
04-08 11:10:43.129  7506  7506 E ActivityManager: ANR in com.vehicle.service
04-08 09:27:44.187  7991  7991 E ActivityManager: CPU usage: 65%
04-08 10:18:39.288  1703  1703 E ActivityManager: ANR in com.android.settings
04-08 10:35:14.928  4390  4390 E ActivityManager: ANR in com.android.systemui
04-08 09:01:07.801  9742  9742 E ActivityManager: ANR in com.android.settings
04-08 10:06:11.225  9577  9577 E ActivityManager: CPU usage: 63%
04-08 10:59:04.286  2074  2074 E ActivityManager: CPU usage: 91%
04-08 10:51:56.089  2679  2679 E ActivityManager: CPU usage: 92%
04-08 09:58:15.684  9184  9184 E ActivityManager: ANR in com.example.app
04-08 10:33:44.616  3463  3463 E ActivityManager: CPU usage: 70%
04-08 11:15:54.842  3596  3596 E ActivityManager: CPU usage: 14%
04-08 12:45:20.537  2035  2035 E ActivityManager: CPU usage: 37%
04-08 09:19:52.859  4045  4045 E ActivityManager: Reason: executing service LocationService
04-08 11:35:56.149  3616  3616 E ActivityManager: Reason: executing service AudioService
04-08 11:33:34.216  8789  8789 E ActivityManager: Reason: executing service AudioService
04-08 09:48:08.893  6716  6716 E ActivityManager: CPU usage: 48%
04-08 09:21:46.780  2422  2422 E ActivityManager: ANR in com.vehicle.service
04-08 09:14:14.279  8124  8124 E ActivityManager: Reason: executing service AudioService
04-08 09:37:03.413  8228  8228 E ActivityManager: Reason: executing service PowerService
... 还有 3657 条匹配日志
```

---

### 车辆 V006 - 949158d0-7225-4326-8434-b08206fec84c_vehicle_V006.log

**基本信息**
- 日志行数: 57290 行
- 匹配条数: 4911 条
- 处理耗时: 560 ms

**问题分布**
- ANR: 4911 条

**匹配日志片段**
```
04-08 19:05:56.779  7449  7449 E ActivityManager: CPU usage: 96%
04-08 19:29:08.809  3143  3143 E ActivityManager: ANR in com.vehicle.service
04-08 18:40:04.954  9113  9113 E ActivityManager: Reason: executing service LocationService
04-08 18:35:04.416  6117  6117 E ActivityManager: CPU usage: 30%
04-08 19:05:15.595  6247  6247 E ActivityManager: ANR in com.android.systemui
04-08 18:24:53.906  6008  6008 E ActivityManager: Reason: executing service SensorService
04-08 17:46:11.044  8655  8655 E ActivityManager: Reason: executing service PowerService
04-08 17:06:00.852  5932  5932 E ActivityManager: CPU usage: 90%
04-08 19:00:02.191  8823  8823 E ActivityManager: CPU usage: 49%
04-08 17:10:31.309  7531  7531 E ActivityManager: Reason: executing service PowerService
04-08 16:55:29.756  9277  9277 E ActivityManager: Reason: executing service LocationService
04-08 17:14:53.078  5758  5758 E ActivityManager: Reason: executing service AudioService
04-08 18:16:27.970  2005  2005 E ActivityManager: Reason: executing service PowerService
04-08 16:01:43.458  4691  4691 E ActivityManager: CPU usage: 54%
04-08 19:45:55.071  9612  9612 E ActivityManager: CPU usage: 33%
04-08 18:12:27.261  7072  7072 E ActivityManager: ANR in com.car.launcher
04-08 19:07:44.275  4459  4459 E ActivityManager: CPU usage: 22%
04-08 19:03:19.614  9336  9336 E ActivityManager: ANR in com.example.app
04-08 17:26:20.755  9672  9672 E ActivityManager: CPU usage: 46%
04-08 17:53:34.454  5562  5562 E ActivityManager: Reason: executing service SensorService
... 还有 4891 条匹配日志
```

---

### 车辆 V005 - a35a37a3-02dd-4b0e-ba0e-cbf39a93755f_vehicle_V005.log

**基本信息**
- 日志行数: 31509 行
- 匹配条数: 2622 条
- 处理耗时: 229 ms

**问题分布**
- ANR: 2622 条

**匹配日志片段**
```
04-08 20:28:52.314  7559  7559 E ActivityManager: Reason: executing service SensorService
04-08 19:15:47.212  5753  5753 E ActivityManager: Reason: executing service AudioService
04-08 19:54:18.590  9095  9095 E ActivityManager: CPU usage: 84%
04-08 17:34:38.232  3811  3811 E ActivityManager: ANR in com.example.app
04-08 20:38:40.638  7506  7506 E ActivityManager: CPU usage: 49%
04-08 17:42:36.798  5161  5161 E ActivityManager: ANR in com.android.systemui
04-08 20:12:02.066  4619  4619 E ActivityManager: CPU usage: 83%
04-08 18:02:45.605  9940  9940 E ActivityManager: Reason: executing service PowerService
04-08 18:10:07.682  6261  6261 E ActivityManager: Reason: executing service LocationService
04-08 20:40:11.924  5892  5892 E ActivityManager: Reason: executing service LocationService
04-08 18:52:05.018  9336  9336 E ActivityManager: ANR in com.android.settings
04-08 17:34:15.706  7003  7003 E ActivityManager: CPU usage: 52%
04-08 17:14:46.575  3239  3239 E ActivityManager: CPU usage: 39%
04-08 17:19:01.265  5379  5379 E ActivityManager: Reason: executing service SensorService
04-08 18:07:08.522  8703  8703 E ActivityManager: ANR in com.car.launcher
04-08 17:39:48.580  6233  6233 E ActivityManager: CPU usage: 36%
04-08 19:27:35.011  2073  2073 E ActivityManager: Reason: executing service SensorService
04-08 19:19:47.913  4645  4645 E ActivityManager: ANR in com.car.launcher
04-08 18:44:40.671  7254  7254 E ActivityManager: CPU usage: 31%
04-08 19:06:52.223  7006  7006 E ActivityManager: ANR in com.android.systemui
... 还有 2602 条匹配日志
```

---

### 车辆 V004 - bec8b21d-fd4c-472d-a1ac-5981974b8a15_vehicle_V004.log

**基本信息**
- 日志行数: 48816 行
- 匹配条数: 4185 条
- 处理耗时: 422 ms

**问题分布**
- ANR: 4185 条

**匹配日志片段**
```
04-08 15:15:18.141  8400  8400 E ActivityManager: ANR in com.example.app
04-08 14:01:01.203  2184  2184 E ActivityManager: Reason: executing service AudioService
04-08 14:21:47.413  1624  1624 E ActivityManager: ANR in com.car.launcher
04-08 15:43:05.703  8141  8141 E ActivityManager: ANR in com.vehicle.service
04-08 14:00:46.703  5967  5967 E ActivityManager: ANR in com.example.app
04-08 17:09:40.404  9547  9547 E ActivityManager: Reason: executing service PowerService
04-08 15:20:04.754  5880  5880 E ActivityManager: ANR in com.android.systemui
04-08 17:49:32.280  3774  3774 E ActivityManager: ANR in com.android.settings
04-08 15:28:03.745  6356  6356 E ActivityManager: CPU usage: 8%
04-08 14:19:37.429  2390  2390 E ActivityManager: ANR in com.car.launcher
04-08 16:09:15.871  3594  3594 E ActivityManager: Reason: executing service AudioService
04-08 15:24:26.993  5025  5025 E ActivityManager: CPU usage: 74%
04-08 14:45:00.566  8414  8414 E ActivityManager: Reason: executing service AudioService
04-08 14:04:28.701  7979  7979 E ActivityManager: ANR in com.example.app
04-08 17:50:36.768  6203  6203 E ActivityManager: CPU usage: 24%
04-08 15:04:23.007  6675  6675 E ActivityManager: ANR in com.vehicle.service
04-08 16:23:59.613  2423  2423 E ActivityManager: ANR in com.vehicle.service
04-08 15:16:58.739  4731  4731 E ActivityManager: ANR in com.vehicle.service
04-08 15:25:22.840  5812  5812 E ActivityManager: Reason: executing service PowerService
04-08 15:13:27.833  6120  6120 E ActivityManager: ANR in com.android.settings
... 还有 4165 条匹配日志
```

---

### 车辆 V003 - 65a3c1f7-8119-4450-8a70-f08085c5b1f7_vehicle_V003.log

**基本信息**
- 日志行数: 25666 行
- 匹配条数: 2140 条
- 处理耗时: 324 ms

**问题分布**
- ANR: 2140 条

**匹配日志片段**
```
04-08 19:12:42.178  2936  2936 E ActivityManager: CPU usage: 31%
04-08 19:48:44.832  8341  8341 E ActivityManager: ANR in com.android.systemui
04-08 19:36:08.180  8401  8401 E ActivityManager: Reason: executing service AudioService
04-08 17:38:36.253  2934  2934 E ActivityManager: CPU usage: 47%
04-08 17:01:57.269  4983  4983 E ActivityManager: Reason: executing service LocationService
04-08 17:34:11.347  9401  9401 E ActivityManager: Reason: executing service LocationService
04-08 17:05:24.561  2835  2835 E ActivityManager: CPU usage: 44%
04-08 18:57:32.976  7274  7274 E ActivityManager: CPU usage: 90%
04-08 20:42:04.848  1814  1814 E ActivityManager: ANR in com.android.systemui
04-08 20:50:08.580  9688  9688 E ActivityManager: Reason: executing service AudioService
04-08 17:01:41.028  2820  2820 E ActivityManager: CPU usage: 95%
04-08 17:42:06.054  3314  3314 E ActivityManager: CPU usage: 8%
04-08 19:33:19.311  2045  2045 E ActivityManager: Reason: executing service LocationService
04-08 20:08:23.375  6238  6238 E ActivityManager: CPU usage: 88%
04-08 18:06:45.096  7100  7100 E ActivityManager: Reason: executing service AudioService
04-08 17:23:44.202  3311  3311 E ActivityManager: ANR in com.example.app
04-08 20:13:21.500  3339  3339 E ActivityManager: CPU usage: 60%
04-08 20:32:21.747  8556  8556 E ActivityManager: CPU usage: 60%
04-08 18:18:36.233  9616  9616 E ActivityManager: Reason: executing service SensorService
04-08 17:32:38.768  3056  3056 E ActivityManager: ANR in com.android.settings
... 还有 2120 条匹配日志
```

---

### 车辆 V002 - 1ab64858-f5c4-416c-bfdc-1252e70498fc_vehicle_V002.log

**基本信息**
- 日志行数: 17333 行
- 匹配条数: 1604 条
- 处理耗时: 299 ms

**问题分布**
- ANR: 1604 条

**匹配日志片段**
```
04-08 14:14:55.029  2929  2929 E ActivityManager: CPU usage: 51%
04-08 14:11:16.300  3107  3107 E ActivityManager: CPU usage: 65%
04-08 13:36:06.959  6765  6765 E ActivityManager: CPU usage: 64%
04-08 14:04:14.942  5829  5829 E ActivityManager: ANR in com.android.settings
04-08 15:44:40.702  1568  1568 E ActivityManager: CPU usage: 4%
04-08 13:25:53.573  1424  1424 E ActivityManager: CPU usage: 46%
04-08 13:05:52.779  5372  5372 E ActivityManager: Reason: executing service LocationService
04-08 13:07:27.539  6959  6959 E ActivityManager: ANR in com.example.app
04-08 13:28:02.405  7690  7690 E ActivityManager: ANR in com.vehicle.service
04-08 13:42:24.282  2540  2540 E ActivityManager: CPU usage: 74%
04-08 13:09:07.024  4601  4601 E ActivityManager: CPU usage: 82%
04-08 14:24:58.363  9538  9538 E ActivityManager: Reason: executing service LocationService
04-08 15:46:07.120  4188  4188 E ActivityManager: ANR in com.example.app
04-08 12:45:15.575  1068  1068 E ActivityManager: ANR in com.android.systemui
04-08 12:47:57.735  6317  6317 E ActivityManager: Reason: executing service AudioService
04-08 13:11:07.392  2121  2121 E ActivityManager: Reason: executing service LocationService
04-08 15:33:30.025  5390  5390 E ActivityManager: CPU usage: 59%
04-08 15:58:33.688  3836  3836 E ActivityManager: ANR in com.android.systemui
04-08 15:48:33.773  3659  3659 E ActivityManager: Reason: executing service AudioService
04-08 14:40:57.043  4745  4745 E ActivityManager: CPU usage: 39%
... 还有 1584 条匹配日志
```

---

### 车辆 V001 - f9993552-6a7c-45d4-bb85-6cdfe5cba231_vehicle_V001.log

**基本信息**
- 日志行数: 36627 行
- 匹配条数: 3086 条
- 处理耗时: 329 ms

**问题分布**
- ANR: 3086 条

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
04-08 11:02:32.427  7257  7257 E ActivityManager: ANR in com.android.settings
04-08 11:15:44.598  3887  3887 E ActivityManager: ANR in com.example.app
04-08 13:38:17.705  2920  2920 E ActivityManager: Reason: executing service AudioService
04-08 12:19:56.864  6310  6310 E ActivityManager: ANR in com.vehicle.service
04-08 13:46:24.711  1651  1651 E ActivityManager: CPU usage: 29%
04-08 11:14:38.014  9994  9994 E ActivityManager: ANR in com.android.settings
04-08 13:37:13.507  5515  5515 E ActivityManager: ANR in com.android.settings
04-08 14:33:03.500  3545  3545 E ActivityManager: CPU usage: 24%
04-08 12:56:07.422  3466  3466 E ActivityManager: CPU usage: 35%
04-08 14:48:28.709  4582  4582 E ActivityManager: CPU usage: 23%
04-08 13:53:24.051  9287  9287 E ActivityManager: CPU usage: 72%
... 还有 3066 条匹配日志
```

---
