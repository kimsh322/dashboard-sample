import { HeaderWithBreadcrumb } from '@/components/breadcrumb/HeaderWithBreadcrumb';

export default function ProductBrandPage() {
  return (
    <>
      <HeaderWithBreadcrumb />
      <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
        <div className="min-h-[100vh] flex-1 rounded-xl bg-muted/50 p-8">
          <h1 className="text-2xl font-bold mb-4">브랜드/상품 관리</h1>
          <p className="text-muted-foreground mb-6">브랜드와 상품 정보를 관리할 수 있습니다.</p>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="bg-background p-6 rounded-lg border">
              <h3 className="text-lg font-semibold mb-2">브랜드 관리</h3>
              <p className="text-sm text-muted-foreground">브랜드 정보 등록 및 수정</p>
            </div>
            <div className="bg-background p-6 rounded-lg border">
              <h3 className="text-lg font-semibold mb-2">상품 관리</h3>
              <p className="text-sm text-muted-foreground">상품 정보 등록 및 수정</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
