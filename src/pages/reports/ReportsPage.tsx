import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import { getReports } from "@/api/reports";
import { ErrorState } from "@/components/common/ErrorState";
import { LoadingSkeleton } from "@/components/common/LoadingSkeleton";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate } from "@/lib/utils";

export function ReportsPage() {
  const query = useQuery({ queryKey: ["reports"], queryFn: getReports });
  if (query.isLoading) return <LoadingSkeleton />;
  if (query.isError) return <ErrorState />;

  return (
    <div className="grid gap-6">
      <PageHeader title="증빙 리포트" description="재해보험 및 피해인정에 제출할 사고 단위 증빙 기록입니다." />
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>리포트 ID</TableHead>
                <TableHead>사고 ID</TableHead>
                <TableHead>사고 유형</TableHead>
                <TableHead>기간</TableHead>
                <TableHead>대응시간</TableHead>
                <TableHead>실패 수</TableHead>
                <TableHead>폐사율</TableHead>
                <TableHead>생성일</TableHead>
                <TableHead>검증 상태</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {query.data?.map((report) => (
                <TableRow key={report.id}>
                  <TableCell>
                    <Link className="font-mono font-black text-ocean underline-offset-4 hover:underline" to={`/reports/${report.id}`}>
                      {report.id}
                    </Link>
                  </TableCell>
                  <TableCell className="font-mono">{report.incidentId}</TableCell>
                  <TableCell>{report.incidentType}</TableCell>
                  <TableCell>{report.period}</TableCell>
                  <TableCell>{report.responseTime}</TableCell>
                  <TableCell className="font-black text-danger">{report.failures}</TableCell>
                  <TableCell>{report.mortalityRate}%</TableCell>
                  <TableCell>{formatDate(report.createdAt)}</TableCell>
                  <TableCell><StatusBadge severity="normal" label={report.validationStatus} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
