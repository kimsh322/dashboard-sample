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

export default function AdKeywordPage() {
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
                <BreadcrumbPage>키워드 성과</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>
      <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
        <div className="min-h-[100vh] flex-1 rounded-xl bg-muted/50 p-8">
          <h1 className="text-2xl font-bold mb-4">키워드 성과 분석</h1>
          <p className="text-muted-foreground mb-6">검색 키워드별 광고 성과와 효율성을 분석합니다.</p>
          <div className="grid gap-6">
            <div className="bg-background p-6 rounded-lg border">
              <h3 className="text-lg font-semibold mb-4">상위 성과 키워드</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 border rounded">
                  <div className="flex-1">
                    <span className="font-medium">여름 원피스</span>
                    <div className="flex gap-4 text-sm text-muted-foreground mt-1">
                      <span>노출: 12,345</span>
                      <span>클릭: 567</span>
                      <span>CTR: 4.6%</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">₩45,600</p>
                    <p className="text-sm text-muted-foreground">광고비</p>
                  </div>
                </div>
                <div className="flex justify-between items-center p-3 border rounded">
                  <div className="flex-1">
                    <span className="font-medium">신발 운동화</span>
                    <div className="flex gap-4 text-sm text-muted-foreground mt-1">
                      <span>노출: 8,901</span>
                      <span>클릭: 234</span>
                      <span>CTR: 2.6%</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">₩32,100</p>
                    <p className="text-sm text-muted-foreground">광고비</p>
                  </div>
                </div>
                <div className="flex justify-between items-center p-3 border rounded">
                  <div className="flex-1">
                    <span className="font-medium">가방 백팩</span>
                    <div className="flex gap-4 text-sm text-muted-foreground mt-1">
                      <span>노출: 6,789</span>
                      <span>클릭: 189</span>
                      <span>CTR: 2.8%</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">₩28,900</p>
                    <p className="text-sm text-muted-foreground">광고비</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-background p-6 rounded-lg border">
              <h3 className="text-lg font-semibold mb-4">키워드 추천</h3>
              <p className="text-muted-foreground mb-4">AI가 분석한 추천 키워드입니다.</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">반팔 티셔츠</span>
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">여름 샌들</span>
                <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">시원한 옷</span>
                <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm">여행 가방</span>
                <span className="px-3 py-1 bg-pink-100 text-pink-800 rounded-full text-sm">모자 캡</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
