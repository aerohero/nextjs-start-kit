import type { Metadata } from "next";
import {
  ActivityIcon,
  CreditCardIcon,
  DollarSignIcon,
  UsersIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export const metadata: Metadata = {
  title: "대시보드",
};

const stats = [
  { title: "총 매출", value: "₩45,231,890", change: "+20.1%", icon: DollarSignIcon },
  { title: "구독자", value: "+2,350", change: "+180.1%", icon: UsersIcon },
  { title: "판매", value: "+12,234", change: "+19%", icon: CreditCardIcon },
  { title: "활성 사용자", value: "+573", change: "+201", icon: ActivityIcon },
];

const recentActivities = [
  { user: "김민수", action: "신규 가입", status: "완료", date: "2026-06-12" },
  { user: "이서연", action: "플랜 업그레이드", status: "완료", date: "2026-06-11" },
  { user: "박지훈", action: "결제 실패", status: "실패", date: "2026-06-11" },
  { user: "최유진", action: "문의 접수", status: "대기", date: "2026-06-10" },
  { user: "정도현", action: "구독 취소", status: "완료", date: "2026-06-09" },
];

export default function DashboardPage() {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-xs text-muted-foreground">
                전월 대비 {stat.change}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader>
          <CardTitle>최근 활동</CardTitle>
          <CardDescription>데모 데이터입니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>사용자</TableHead>
                <TableHead>활동</TableHead>
                <TableHead>상태</TableHead>
                <TableHead className="text-right">날짜</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentActivities.map((activity) => (
                <TableRow key={`${activity.user}-${activity.action}`}>
                  <TableCell className="font-medium">{activity.user}</TableCell>
                  <TableCell>{activity.action}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        activity.status === "실패"
                          ? "destructive"
                          : activity.status === "대기"
                            ? "outline"
                            : "secondary"
                      }
                    >
                      {activity.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">{activity.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
