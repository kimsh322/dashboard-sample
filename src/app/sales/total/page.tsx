import { HeaderWithBreadcrumb } from '@/components/breadcrumb/HeaderWithBreadcrumb';

export default function SalesTotalPage() {
  return (
    <>
      <HeaderWithBreadcrumb />
      <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
        <div className="grid auto-rows-min gap-4 md:grid-cols-3">
          <div className="bg-background p-6 rounded-lg border">
            <h3 className="text-lg font-semibold mb-2">총 매출</h3>
            <p className="text-3xl font-bold">₩12,345,678</p>
            <p className="text-sm text-muted-foreground">전월 대비 +12%</p>
          </div>
          <div className="bg-background p-6 rounded-lg border">
            <h3 className="text-lg font-semibold mb-2">주문 수</h3>
            <p className="text-3xl font-bold">1,234</p>
            <p className="text-sm text-muted-foreground">전월 대비 +8%</p>
          </div>
          <div className="bg-background p-6 rounded-lg border">
            <h3 className="text-lg font-semibold mb-2">평균 주문액</h3>
            <p className="text-3xl font-bold">₩10,050</p>
            <p className="text-sm text-muted-foreground">전월 대비 +3%</p>
          </div>
        </div>
        <div className="bg-muted/50 min-h-[100vh] flex-1 rounded-xl p-8">
          <h1 className="text-2xl font-bold mb-4">전체 매출 통계</h1>
          <p className="text-muted-foreground">전체 매출 현황과 트렌드를 확인할 수 있습니다.</p>
        </div>
      </div>
    </>
  );
}
