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

export default function AIProductPage() {
  return (
    <>
      <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
        <div className="flex items-center gap-2 px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 data-[orientation=vertical]:h-4" />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink href="/ai">AI 세일즈부스터</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem>
                <BreadcrumbPage>상품진단</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>
      <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
        <div className="min-h-[100vh] flex-1 rounded-xl bg-muted/50 p-8">
          <h1 className="text-2xl font-bold mb-4">AI 상품진단</h1>
          <p className="text-muted-foreground mb-6">AI 기술을 활용하여 상품의 성과를 분석하고 개선점을 제안합니다.</p>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="bg-background p-6 rounded-lg border">
              <h3 className="text-lg font-semibold mb-4">📊 성과 분석</h3>
              <p className="text-muted-foreground mb-4">상품의 판매 성과와 트렌드를 AI가 분석합니다.</p>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">판매 성과</span>
                  <span className="text-sm font-semibold">우수</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">시장 트렌드</span>
                  <span className="text-sm font-semibold">상승</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">경쟁 분석</span>
                  <span className="text-sm font-semibold">보통</span>
                </div>
              </div>
            </div>
            <div className="bg-background p-6 rounded-lg border">
              <h3 className="text-lg font-semibold mb-4">💡 개선 제안</h3>
              <p className="text-muted-foreground mb-4">AI가 분석한 결과를 바탕으로 개선점을 제안합니다.</p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  상품 이미지 품질 개선
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  키워드 최적화 필요
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                  가격 전략 재검토
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
