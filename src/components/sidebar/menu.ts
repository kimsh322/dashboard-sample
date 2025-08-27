import { BookOpen, Bot, Settings2, SquareTerminal } from 'lucide-react';

export const MENU = [
  {
    title: '상품 관리',
    url: '#',
    icon: SquareTerminal,
    items: [
      {
        title: '상품 조회',
        url: '/product/list',
      },
      {
        title: '브랜드/상품 관리',
        url: '/product/brand',
      },
    ],
  },
  {
    title: '매출 통계',
    url: '#',
    icon: BookOpen,
    items: [
      {
        title: '전체 통계',
        url: '/sales/total',
      },
      {
        title: '브랜드 통계',
        url: '/sales/brand',
      },
      {
        title: '상품 통계',
        url: '/sales/product',
      },
    ],
  },
  {
    title: 'AI 세일즈부스터',
    url: '#',
    icon: Bot,
    items: [
      {
        title: '상품진단',
        url: '/ai/product',
      },
    ],
  },
  {
    title: '광고 관리',
    url: '#',
    icon: Settings2,
    items: [
      {
        title: '캠페인 성과',
        url: '/ad/campaign',
      },
      {
        title: '키워드 성과',
        url: '/ad/keyword',
      },
    ],
  },
];

// 드롭다운 없는 메뉴
// projects: [
//   {
//     name: 'Design Engineering',
//     url: '#',
//     icon: Frame,
//   },
//   {
//     name: 'Sales & Marketing',
//     url: '#',
//     icon: PieChart,
//   },
//   {
//     name: 'Travel',
//     url: '#',
//     icon: Map,
//   },
// ],
