"use client";

import React, { useState } from "react";
import { OverviewGrid } from "./OverviewGrid";
import { CategorizedDashboards } from "./CategorizedDashboards";

export const METRIC_CATEGORIES = [
  {
    name: "平台运行总览类",
    metrics: [
      { id: "m1", title: "文明繁荣度", value: "89", trend: "up", trendValue: "+2", statusColor: "bg-primary" },
      { id: "m2", title: "文明演进率", value: "94%", trend: "up", trendValue: "+1.2%", statusColor: "bg-primary" },
      { id: "m3", title: "自治闭环率", value: "76.5%", trend: "up", trendValue: "+3%", statusColor: "bg-primary" },
      { id: "m4", title: "活跃元神数", value: "14,092", trend: "down", trendValue: "-12", statusColor: "bg-tertiary" },
      { id: "m5", title: "待处理工单数", value: "342", trend: "down", trendValue: "-5", statusColor: "bg-text-max" },
    ]
  },
  {
    name: "算力服务与调用类",
    metrics: [
      { id: "m6", title: "算力调用次数", value: "1.2M", trend: "up", trendValue: "+50K", statusColor: "bg-primary" },
      { id: "m7", title: "调用成功率", value: "99.9%", trend: "up", trendValue: "+0.01%", statusColor: "bg-tertiary" },
    ]
  },
  {
    name: "计费与账务类",
    metrics: [
      { id: "m8", title: "总账单金额", value: "842k", trend: "up", trendValue: "+15%", statusColor: "bg-secondary", isCurrency: true },
      { id: "m9", title: "异常账单数", value: "15", trend: "up", trendValue: "+2", statusColor: "bg-red-500", isRisk: true },
    ]
  },
  {
    name: "异常与安全类",
    metrics: [
      { id: "m10", title: "高危告警数", value: "12", trend: "up", trendValue: "+4", statusColor: "bg-red-500", isRisk: true },
      { id: "m11", title: "未处理高危告警数", value: "3", trend: "up", trendValue: "+1", statusColor: "bg-red-500", isRisk: true },
    ]
  },
  {
    name: "治理与处置类",
    metrics: [
      { id: "m12", title: "申诉单数", value: "108", trend: "down", trendValue: "-12", statusColor: "bg-secondary" },
      { id: "m13", title: "工单闭环率", value: "88%", trend: "up", trendValue: "+2%", statusColor: "bg-tertiary" },
      { id: "m14", title: "仲裁提交率", value: "45%", trend: "up", trendValue: "+5%", statusColor: "bg-primary" },
    ]
  },
  {
    name: "账户/灵量/信用类",
    metrics: [
      { id: "m15", title: "惩罚扣减金额", value: "45.2k", trend: "down", trendValue: "-1.5k", statusColor: "bg-secondary", isCurrency: true },
      { id: "m16", title: "信用值变动次数", value: "128", trend: "up", trendValue: "+16", statusColor: "bg-primary" },
    ]
  }
];

export const ALL_METRICS = METRIC_CATEGORIES.flatMap(c => c.metrics);

export function MetricsInteractiveArea() {
  // Default selection: M4, M10, M8, M15 (based on the original mock data)
  const [selectedMetricIds, setSelectedMetricIds] = useState<string[]>(["m4", "m10", "m8", "m15"]);
  
  // Default active metric: the first one in the selected array
  const [activeMetricId, setActiveMetricId] = useState<string>("m4");

  const handleSelectMetric = (id: string) => {
    setActiveMetricId(id);
  };

  const handleSaveConfig = (newIds: string[]) => {
    setSelectedMetricIds(newIds);
    // If the active metric is no longer in the selected list, default to the first newly selected one
    if (newIds.length > 0 && !newIds.includes(activeMetricId)) {
      setActiveMetricId(newIds[0]);
    }
  };

  const visibleMetrics = selectedMetricIds.map(id => ALL_METRICS.find(m => m.id === id)!).filter(Boolean);
  const activeMetric = ALL_METRICS.find(m => m.id === activeMetricId) || visibleMetrics[0];

  return (
    <div className="flex flex-col gap-0 w-full relative">
      <OverviewGrid 
        metrics={visibleMetrics}
        activeMetricId={activeMetricId}
        onSelectMetric={handleSelectMetric}
        onSaveConfig={handleSaveConfig}
      />
      
      {activeMetric && (
        <CategorizedDashboards 
          activeMetric={activeMetric} 
        />
      )}
    </div>
  );
}
