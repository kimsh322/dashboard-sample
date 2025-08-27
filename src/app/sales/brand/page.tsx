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

export default function SalesBrandPage() {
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
                <BreadcrumbPage>브랜드 통계</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>
      <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
        <div className="min-h-[100vh] flex-1 rounded-xl bg-muted/50 p-8">
          <h1 className="text-2xl font-bold mb-4">브랜드별 매출 통계</h1>
          <p className="text-muted-foreground mb-6">브랜드별 매출 현황과 성과를 분석할 수 있습니다.</p>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div className="bg-background p-6 rounded-lg border">
              <h3 className="text-lg font-semibold mb-2">브랜드 A</h3>
              <p className="text-2xl font-bold">₩5,234,567</p>
              <p className="text-sm text-muted-foreground">전체의 42.4%</p>
            </div>
            <div className="bg-background p-6 rounded-lg border">
              <h3 className="text-lg font-semibold mb-2">브랜드 B</h3>
              <p className="text-2xl font-bold">₩3,456,789</p>
              <p className="text-sm text-muted-foreground">전체의 28.0%</p>
            </div>
            <div className="bg-background p-6 rounded-lg border">
              <h3 className="text-lg font-semibold mb-2">브랜드 C</h3>
              <p className="text-2xl font-bold">₩2,345,678</p>
              <p className="text-sm text-muted-foreground">전체의 19.0%</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
