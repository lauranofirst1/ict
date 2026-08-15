import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import { getTanks } from "@/api/tanks";
import { ErrorState } from "@/components/common/ErrorState";
import { LoadingSkeleton } from "@/components/common/LoadingSkeleton";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { SegmentedTabs } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatTime } from "@/lib/utils";

const filters = ["전체", "정상", "주의", "위험", "장비 이상"];

export function TanksPage() {
  const [filter, setFilter] = useState("전체");
  const query = useQuery({ queryKey: ["tanks"], queryFn: getTanks });

  const tanks = useMemo(() => {
    const items = query.data ?? [];
    if (filter === "전체") return items;
    const map = { 정상: "normal", 주의: "warning", 위험: "danger", "장비 이상": "fault" };
    return items.filter((tank) => tank.severity === map[filter as keyof typeof map]);
  }, [filter, query.data]);

  if (query.isLoading) return <LoadingSkeleton />;
  if (query.isError) return <ErrorState />;

  return (
    <div className="grid gap-6">
      <PageHeader title="수조 현황" description="수조별 수온, DO, ValueState, 장비 상태를 표준 필드 기준으로 확인합니다." />
      <SegmentedTabs value={filter} onValueChange={setFilter} items={filters} />
      <Card className="overflow-hidden">
        <div className="hidden overflow-x-auto md:block">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>수조</TableHead>
                <TableHead>현재 수온</TableHead>
                <TableHead>DO</TableHead>
                <TableHead>ValueState</TableHead>
                <TableHead>펌프 상태</TableHead>
                <TableHead>마지막 측정</TableHead>
                <TableHead>상태</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tanks.map((tank) => (
                <TableRow key={tank.id}>
                  <TableCell>
                    <Link className="font-extrabold text-ocean underline-offset-4 hover:underline" to={`/tanks/${tank.id}`}>
                      {tank.name}
                    </Link>
                  </TableCell>
                  <TableCell className="font-black">{tank.temperature.toFixed(1)}℃</TableCell>
                  <TableCell>{tank.dissolvedOxygen}</TableCell>
                  <TableCell className="font-mono font-bold">{tank.valueState}</TableCell>
                  <TableCell>{tank.pumpStatus}</TableCell>
                  <TableCell>{formatTime(tank.lastMeasured)}</TableCell>
                  <TableCell><StatusBadge severity={tank.severity} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="grid gap-3 p-3 md:hidden">
          {tanks.map((tank) => (
            <Link key={tank.id} to={`/tanks/${tank.id}`} className="rounded-lg border border-borderLine p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-extrabold text-primaryNavy">{tank.name}</p>
                  <p className="mt-1 text-3xl font-black">{tank.temperature.toFixed(1)}℃</p>
                </div>
                <StatusBadge severity={tank.severity} />
              </div>
              <p className="mt-3 text-sm font-bold text-mutedText">DO {tank.dissolvedOxygen} · {tank.valueState} · {tank.pumpStatus}</p>
            </Link>
          ))}
        </div>
      </Card>
    </div>
  );
}
