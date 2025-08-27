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

export default function SalesProductPage() {
  return (
    <>
      <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
        <div className="flex items-center gap-2 px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 data-[orientation=vertical]:h-4" />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink href="/sales">매출 통계</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem>
                <BreadcrumbPage>상품 통계</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>
      <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
        <div className="min-h-[100vh] flex-1 rounded-xl bg-muted/50 p-8">
          <h1 className="text-2xl font-bold mb-4">상품별 매출 통계</h1>
          <p className="text-muted-foreground mb-6">개별 상품의 매출 성과와 판매 트렌드를 확인할 수 있습니다.</p>
          <div className="grid gap-4">
            <div className="bg-background p-6 rounded-lg border">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">베스트셀러 상품</h3>
                <span className="text-sm text-muted-foreground">이번 달 기준</span>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span>상품 A</span>
                  <span className="font-semibold">₩1,234,567</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>상품 B</span>
                  <span className="font-semibold">₩987,654</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>상품 C</span>
                  <span className="font-semibold">₩765,432</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
