import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Separator } from '@/components/ui/separator';
import { SidebarTrigger } from '@/components/ui/sidebar';

export default function AdCampaignPage() {
  return (
    <>
      <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
        <div className="flex items-center gap-2 px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 data-[orientation=vertical]:h-4" />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink href="/ad">광고 관리</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem>
                <BreadcrumbPage>캠페인 성과</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>
      <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
        <div className="grid auto-rows-min gap-4 md:grid-cols-4">
          <div className="bg-background p-6 rounded-lg border">
            <h3 className="text-sm font-medium mb-2">총 광고비</h3>
            <p className="text-2xl font-bold">₩2,345,000</p>
            <p className="text-sm text-muted-foreground">이번 달</p>
          </div>
          <div className="bg-background p-6 rounded-lg border">
            <h3 className="text-sm font-medium mb-2">노출 수</h3>
            <p className="text-2xl font-bold">1,234,567</p>
            <p className="text-sm text-green-600">+15.3%</p>
          </div>
          <div className="bg-background p-6 rounded-lg border">
            <h3 className="text-sm font-medium mb-2">클릭률</h3>
            <p className="text-2xl font-bold">2.34%</p>
            <p className="text-sm text-green-600">+0.2%</p>
          </div>
          <div className="bg-background p-6 rounded-lg border">
            <h3 className="text-sm font-medium mb-2">전환율</h3>
            <p className="text-2xl font-bold">1.23%</p>
            <p className="text-sm text-red-600">-0.1%</p>
          </div>
        </div>
        <div className="bg-muted/50 min-h-[100vh] flex-1 rounded-xl p-8">
          <h1 className="text-2xl font-bold mb-4">캠페인 성과 분석</h1>
          <p className="text-muted-foreground mb-6">
            진행 중인 광고 캠페인의 성과를 실시간으로 모니터링할 수 있습니다.
          </p>
          <div className="bg-background p-6 rounded-lg border">
            <h3 className="text-lg font-semibold mb-4">활성 캠페인 목록</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 border rounded">
                <div>
                  <h4 className="font-medium">여름 시즌 캠페인</h4>
                  <p className="text-sm text-muted-foreground">예산: ₩500,000 | 기간: 2024.06.01 ~ 2024.08.31</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">₩234,567</p>
                  <p className="text-sm text-muted-foreground">소진 금액</p>
                </div>
              </div>
              <div className="flex justify-between items-center p-4 border rounded">
                <div>
                  <h4 className="font-medium">신제품 론칭 캠페인</h4>
                  <p className="text-sm text-muted-foreground">예산: ₩300,000 | 기간: 2024.07.01 ~ 2024.07.31</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">₩156,789</p>
                  <p className="text-sm text-muted-foreground">소진 금액</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
