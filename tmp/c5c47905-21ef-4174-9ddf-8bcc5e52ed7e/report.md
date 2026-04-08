# 日志分析报告

**生成时间**: 2026/4/9 00:43:19
**日志文件**: 6 份（6 辆车）
**筛查规则**: PMS关键字日志统计

## 统计总览

| 车辆ID | 日志文件 | 匹配条数 | ANR | DisplayPowerController | PowerManagerService | PMS | CPMS | 状态 |
|--------|----------|----------|-----|------------------------|---------------------|-----|------|------|
| V002 | 49a25588-f88b-451d-83e7-a265fb8ee44a_vehicle_V002.log | 5791 | 0 | 0 | 0 | 5791 | 0 | ✅ |
| V003 | 3632895c-6793-4f7e-a092-232faf988aea_vehicle_V003.log | 8615 | 0 | 0 | 0 | 8615 | 0 | ✅ |
| V004 | 72b97ea8-3c7a-4a72-84ec-811bd87dec00_vehicle_V004.log | 16292 | 0 | 0 | 0 | 16292 | 0 | ✅ |
| V005 | bc0b7852-798a-480a-a05d-8d12aabca68c_vehicle_V005.log | 10742 | 0 | 0 | 0 | 10742 | 0 | ✅ |
| V006 | 757fb079-697f-4d2e-bdce-e833b9e841ac_vehicle_V006.log | 18850 | 0 | 0 | 0 | 18850 | 0 | ✅ |
| V007 | d1c22826-ca7a-40c8-ba2a-74e5be8e2889_vehicle_V007.log | 15134 | 0 | 0 | 0 | 15134 | 0 | ✅ |

---

## 各车辆详细报告

### 车辆 V002 - 49a25588-f88b-451d-83e7-a265fb8ee44a_vehicle_V002.log

**基本信息**
- 日志行数: 17333 行
- 匹配条数: 5791 条
- 处理耗时: 130 ms

**问题分布**
- PMS: 5791 条

**匹配日志片段**
```
04-08 14:05:43.665  4921  4921 E PMS: Permission denied for com.android.settings
04-08 15:23:00.830  1005  1005 E CPMS: Battery temperature warning: 55C
04-08 14:01:55.790  3257  3257 E PMS: Package manager service crashed
04-08 13:37:07.491  6238  6238 W CPMS: Vehicle power state transition failed
04-08 12:09:34.617  1018  1018 E CPMS: Battery temperature warning: 50C
04-08 15:27:13.239  9801  9801 E PMS: Package manager service crashed
04-08 15:42:03.720  8237  8237 I CPMS: Vehicle power state: BRIGHT
04-08 12:38:36.202  3360  3360 W PMS: Package com.example.app not found
04-08 15:43:23.005  8338  8338 I CPMS: Vehicle power state: OFF
04-08 14:42:16.323  8067  8067 W CPMS: Power mode change blocked
04-08 12:07:46.947  1550  1550 W PMS: Package com.vehicle.service not found
04-08 15:04:00.821  4541  4541 W CPMS: Power mode change blocked
04-08 12:30:45.990  7583  7583 W CPMS: Power mode change blocked
04-08 13:33:23.488  9312  9312 W CPMS: Vehicle power state transition failed
04-08 15:19:54.753  7555  7555 E PMS: Permission denied for com.example.app
04-08 13:47:35.087  4615  4615 W PMS: Package com.car.launcher not found
04-08 12:05:25.332  7904  7904 E PMS: Permission denied for com.android.systemui
04-08 14:34:00.163  6666  6666 E CPMS: Car power management service error
04-08 15:35:08.317  5982  5982 E PMS: Permission denied for com.car.launcher
04-08 13:38:29.975  2486  2486 I CPMS: Vehicle power state: ON
... 还有 5771 条匹配日志
```

---

### 车辆 V003 - 3632895c-6793-4f7e-a092-232faf988aea_vehicle_V003.log

**基本信息**
- 日志行数: 25666 行
- 匹配条数: 8615 条
- 处理耗时: 181 ms

**问题分布**
- PMS: 8615 条

**匹配日志片段**
```
04-08 17:31:11.072  9813  9813 E CPMS: Car power management service error
04-08 17:14:02.505  1295  1295 E PMS: Package manager service crashed
04-08 19:52:04.298  5425  5425 E PMS: Package manager service crashed
04-08 18:11:22.925  9406  9406 W PMS: Package com.example.app not found
04-08 18:37:24.611  4781  4781 W PMS: Package install failed: com.example.app
04-08 18:16:57.704  9294  9294 W PMS: Package com.android.systemui not found
04-08 19:27:01.626  9931  9931 E PMS: Permission denied for com.car.launcher
04-08 18:31:51.874  1949  1949 E PMS: Package manager service crashed
04-08 19:34:31.121  2533  2533 E PMS: Permission denied for com.android.settings
04-08 20:11:33.591  7750  7750 W CPMS: Vehicle power state transition failed
04-08 20:13:09.555  1535  1535 W PMS: Package install failed: com.vehicle.service
04-08 20:17:02.739  4156  4156 W CPMS: Power mode change blocked
04-08 18:42:28.239  8565  8565 I CPMS: Vehicle power state: BRIGHT
04-08 19:27:27.873  5366  5366 W PMS: Package install failed: com.car.launcher
04-08 17:23:06.818  1137  1137 E PMS: Package manager service crashed
04-08 17:53:33.955  1295  1295 W PMS: Package com.android.systemui not found
04-08 18:55:02.884  1276  1276 E CPMS: Battery temperature warning: 45C
04-08 18:18:36.040  2954  2954 E PMS: Package manager service crashed
04-08 20:55:15.993  7992  7992 W PMS: Package install failed: com.android.systemui
04-08 18:39:27.424  4741  4741 E CPMS: Vehicle power management failed
... 还有 8595 条匹配日志
```

---

### 车辆 V004 - 72b97ea8-3c7a-4a72-84ec-811bd87dec00_vehicle_V004.log

**基本信息**
- 日志行数: 48816 行
- 匹配条数: 16292 条
- 处理耗时: 294 ms

**问题分布**
- PMS: 16292 条

**匹配日志片段**
```
04-08 17:48:54.322  9707  9707 W PMS: Package com.android.settings not found
04-08 15:30:42.952  6815  6815 E PMS: Permission denied for com.car.launcher
04-08 16:27:58.244  1486  1486 E PMS: Permission denied for com.android.systemui
04-08 16:55:10.940  9718  9718 I CPMS: Vehicle power state: DIM
04-08 15:32:57.182  1636  1636 E CPMS: Car power management service error
04-08 17:32:11.474  1004  1004 E PMS: Permission denied for com.vehicle.service
04-08 14:02:55.828  2645  2645 E PMS: Package manager service crashed
04-08 16:18:22.314  8400  8400 I CPMS: Vehicle power state: ON
04-08 15:41:04.463  2039  2039 W CPMS: Vehicle power state transition failed
04-08 14:45:18.360  2585  2585 W CPMS: Power mode change blocked
04-08 15:58:42.346  8822  8822 E CPMS: Battery temperature warning: 55C
04-08 17:48:14.641  2425  2425 E PMS: Package manager service crashed
04-08 15:29:50.217  6443  6443 E PMS: Package manager service crashed
04-08 16:32:59.735  8894  8894 E PMS: Package manager error: com.example.app
04-08 15:38:22.872  7598  7598 W CPMS: Power mode change blocked
04-08 16:05:33.398  5890  5890 W CPMS: Vehicle power state transition failed
04-08 16:24:11.080  5374  5374 W PMS: Package install failed: com.car.launcher
04-08 14:09:36.094  5753  5753 E PMS: Package manager service crashed
04-08 15:38:09.492  6005  6005 E CPMS: Car power management service error
04-08 14:32:28.561  8151  8151 E PMS: Permission denied for com.vehicle.service
... 还有 16272 条匹配日志
```

---

### 车辆 V005 - bc0b7852-798a-480a-a05d-8d12aabca68c_vehicle_V005.log

**基本信息**
- 日志行数: 31509 行
- 匹配条数: 10742 条
- 处理耗时: 219 ms

**问题分布**
- PMS: 10742 条

**匹配日志片段**
```
04-08 19:16:48.539  3606  3606 E PMS: Permission denied for com.car.launcher
04-08 19:28:21.330  9354  9354 W CPMS: Vehicle power state transition failed
04-08 18:32:40.358  9467  9467 W CPMS: Power mode change blocked
04-08 18:34:34.117  2809  2809 E CPMS: Battery temperature warning: 45C
04-08 18:37:18.543  1731  1731 E PMS: Package manager service crashed
04-08 18:44:16.231  1762  1762 E PMS: Permission denied for com.car.launcher
04-08 20:04:48.145  5793  5793 W PMS: Package install failed: com.vehicle.service
04-08 18:13:58.671  5206  5206 E PMS: Permission denied for com.vehicle.service
04-08 19:55:46.307  2125  2125 E PMS: Permission denied for com.car.launcher
04-08 19:28:22.249  5710  5710 E PMS: Package manager service crashed
04-08 18:46:59.606  5354  5354 I CPMS: Vehicle power state: BRIGHT
04-08 19:37:11.103  6717  6717 W PMS: Package com.car.launcher not found
04-08 19:43:35.421  5256  5256 E PMS: Permission denied for com.car.launcher
04-08 20:46:37.752  2754  2754 W PMS: Package com.android.settings not found
04-08 17:55:57.711  1307  1307 W CPMS: Power mode change blocked
04-08 17:53:18.046  3323  3323 E CPMS: Car power management service error
04-08 19:32:37.187  4467  4467 E CPMS: Car power management service error
04-08 18:18:29.881  8046  8046 E PMS: Permission denied for com.android.settings
04-08 19:58:02.856  3953  3953 E CPMS: Car power management service error
04-08 18:42:14.175  7280  7280 W CPMS: Vehicle power state transition failed
... 还有 10722 条匹配日志
```

---

### 车辆 V006 - 757fb079-697f-4d2e-bdce-e833b9e841ac_vehicle_V006.log

**基本信息**
- 日志行数: 57290 行
- 匹配条数: 18850 条
- 处理耗时: 313 ms

**问题分布**
- PMS: 18850 条

**匹配日志片段**
```
04-08 19:54:41.932  7873  7873 W CPMS: Vehicle power state transition failed
04-08 19:14:21.769  8095  8095 I CPMS: Vehicle power state: DIM
04-08 19:40:47.887  6387  6387 W PMS: Package com.vehicle.service not found
04-08 17:31:12.741  4571  4571 W CPMS: Power mode change blocked
04-08 18:13:27.009  8736  8736 W CPMS: Power mode change blocked
04-08 19:53:00.990  8897  8897 E PMS: Package manager service crashed
04-08 19:47:17.660  1740  1740 I CPMS: Vehicle power state: DIM
04-08 17:10:39.445  4558  4558 E CPMS: Battery temperature warning: 45C
04-08 19:18:30.318  3925  3925 E PMS: Package manager service crashed
04-08 16:39:22.773  6882  6882 E CPMS: Car power management service error
04-08 18:34:02.917  5040  5040 E PMS: Package manager service crashed
04-08 16:42:14.863  8516  8516 I CPMS: Vehicle power state: ON
04-08 16:51:19.818  7269  7269 W PMS: Package com.android.settings not found
04-08 18:26:49.869  1543  1543 W PMS: Package install failed: com.car.launcher
04-08 18:01:38.380  2830  2830 I CPMS: Vehicle power state: BRIGHT
04-08 16:29:30.965  5093  5093 I CPMS: Vehicle power state: DIM
04-08 16:56:29.168  4645  4645 I CPMS: Vehicle power state: ON
04-08 19:04:50.073  2838  2838 E PMS: Package manager service crashed
04-08 18:58:41.614  2185  2185 E CPMS: Car power management service error
04-08 19:25:36.579  4290  4290 W CPMS: Vehicle power state transition failed
... 还有 18830 条匹配日志
```

---

### 车辆 V007 - d1c22826-ca7a-40c8-ba2a-74e5be8e2889_vehicle_V007.log

**基本信息**
- 日志行数: 44749 行
- 匹配条数: 15134 条
- 处理耗时: 194 ms

**问题分布**
- PMS: 15134 条

**匹配日志片段**
```
04-08 12:23:28.430  3167  3167 W PMS: Package com.android.systemui not found
04-08 10:05:44.428  4017  4017 E PMS: Permission denied for com.android.systemui
04-08 11:44:53.581  4217  4217 E PMS: Permission denied for com.android.settings
04-08 10:21:52.113  6372  6372 W PMS: Package install failed: com.vehicle.service
04-08 12:55:17.132  7418  7418 W CPMS: Vehicle power state transition failed
04-08 10:08:36.516  5000  5000 W PMS: Package com.example.app not found
04-08 10:47:54.971  5930  5930 E PMS: Permission denied for com.android.systemui
04-08 12:13:00.546  6058  6058 E PMS: Permission denied for com.car.launcher
04-08 10:30:25.246  4559  4559 E CPMS: Car power management service error
04-08 11:49:12.149  4157  4157 E PMS: Permission denied for com.vehicle.service
04-08 09:33:09.315  9794  9794 E CPMS: Car power management service error
04-08 09:08:31.352  4323  4323 I CPMS: Vehicle power state: OFF
04-08 12:50:07.574  2654  2654 W PMS: Package install failed: com.vehicle.service
04-08 11:02:12.684  4016  4016 E CPMS: Car power management service error
04-08 10:16:56.053  2335  2335 W PMS: Package com.example.app not found
04-08 09:35:13.296  9591  9591 W CPMS: Power mode change blocked
04-08 12:13:51.541  9051  9051 E PMS: Package manager service crashed
04-08 12:06:32.095  5167  5167 E PMS: Package manager service crashed
04-08 11:29:31.514  8778  8778 W CPMS: Vehicle power state transition failed
04-08 09:43:24.148  7537  7537 W PMS: Package com.android.settings not found
... 还有 15114 条匹配日志
```

---
