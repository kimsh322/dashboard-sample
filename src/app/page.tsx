import { HeaderWithBreadcrumb } from '@/components/breadcrumb/HeaderWithBreadcrumb';

export default function HomePage() {
  return (
    <>
      <HeaderWithBreadcrumb />
      <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
        <div className="min-h-[100vh] flex-1 rounded-xl bg-muted/50 p-8">
          <h1 className="text-2xl font-bold mb-4">Dister 3.0에 오신 것을 환영합니다!</h1>
          <p className="text-muted-foreground">사이드바에서 원하는 메뉴를 선택해보세요.</p>
        </div>
      </div>
    </>
  );
}
