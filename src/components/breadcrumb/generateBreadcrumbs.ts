import { MENU } from '../sidebar/menu';

interface BreadcrumbItem {
  title: string;
  href?: string;
}

export const generateBreadcrumbs = (pathname: string): BreadcrumbItem[] => {
  // 메인 페이지인 경우
  if (pathname === '/') {
    return [{ title: '대시보드' }];
  }

  // URL 경로를 분석하여 breadcrumb 생성
  const pathSegments = pathname.split('/').filter(Boolean);

  if (pathSegments.length === 0) {
    return [{ title: '대시보드' }];
  }

  // 메뉴 구조에서 해당 경로 찾기
  for (const menuGroup of MENU) {
    for (const menuItem of menuGroup.items) {
      if (menuItem.url === pathname) {
        return [{ title: menuGroup.title, href: '#' }, { title: menuItem.title }];
      }
    }
  }

  // 메뉴에서 찾지 못한 경우 URL 기반으로 생성
  const breadcrumbs: BreadcrumbItem[] = [];

  // 첫 번째 세그먼트에 따라 상위 카테고리 결정
  const firstSegment = pathSegments[0];
  switch (firstSegment) {
    case 'product':
      breadcrumbs.push({ title: '상품 관리', href: '#' });
      break;
    case 'sales':
      breadcrumbs.push({ title: '매출 통계', href: '#' });
      break;
    case 'ad':
      breadcrumbs.push({ title: '광고 관리', href: '#' });
      break;
    case 'ai':
      breadcrumbs.push({ title: 'AI 세일즈부스터', href: '#' });
      break;
    default:
      breadcrumbs.push({ title: firstSegment, href: '#' });
  }

  // 두 번째 세그먼트에 따라 페이지 이름 결정
  if (pathSegments.length > 1) {
    const secondSegment = pathSegments[1];
    let pageTitle = '';

    if (firstSegment === 'product') {
      switch (secondSegment) {
        case 'list':
          pageTitle = '상품 조회';
          break;
        case 'brand':
          pageTitle = '브랜드/상품 관리';
          break;
        default:
          pageTitle = secondSegment;
      }
    } else if (firstSegment === 'sales') {
      switch (secondSegment) {
        case 'total':
          pageTitle = '전체 통계';
          break;
        case 'brand':
          pageTitle = '브랜드 통계';
          break;
        case 'product':
          pageTitle = '상품 통계';
          break;
        default:
          pageTitle = secondSegment;
      }
    } else if (firstSegment === 'ad') {
      switch (secondSegment) {
        case 'campaign':
          pageTitle = '캠페인 성과';
          break;
        case 'keyword':
          pageTitle = '키워드 성과';
          break;
        default:
          pageTitle = secondSegment;
      }
    } else if (firstSegment === 'ai') {
      switch (secondSegment) {
        case 'product':
          pageTitle = '상품진단';
          break;
        default:
          pageTitle = secondSegment;
      }
    }

    breadcrumbs.push({ title: pageTitle });
  }

  return breadcrumbs;
};
