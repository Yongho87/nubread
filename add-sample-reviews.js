// Sample script to add test reviews to localStorage
// This would be run in the browser console to add some test data

const sampleReviews = [
  {
    id: 'review_sample1',
    productId: 1, // 크루아상
    userId: 'test_user_1',
    userName: '김빵순',
    rating: 5,
    comment: '정말 맛있어요! 버터 향이 진짜 풍부하고 겉은 바삭하고 속은 부드러워서 프랑스에서 먹던 크루아상 맛이 나네요. 다음에도 꼭 주문할게요!',
    createdAt: new Date('2024-01-15T10:30:00'),
  },
  {
    id: 'review_sample2',
    productId: 1, // 크루아상
    userId: 'test_user_2',
    userName: '이맛있',
    rating: 4,
    comment: '크루아상 좋아하는데 여기 정말 괜찮네요. 조금 더 바삭했으면 좋겠지만 그래도 만족합니다. 커피랑 같이 먹으니까 최고예요.',
    createdAt: new Date('2024-01-16T15:45:00'),
  },
  {
    id: 'review_sample3',
    productId: 2, // 바게트
    userId: 'test_user_3',
    userName: '박부드러움',
    rating: 5,
    comment: '바게트 진짜 맛있어요! 겉은 딱딱하고 속은 정말 부드러워서 전통적인 바게트 맛이 나요. 스프랑 같이 먹으니까 진짜 좋았습니다.',
    createdAt: new Date('2024-01-17T12:20:00'),
  },
  {
    id: 'review_sample4',
    productId: 3, // 식빵
    userId: 'test_user_4',
    userName: '최달콤',
    rating: 4,
    comment: '아이들이 정말 좋아해요. 부드럽고 달콤해서 토스트로 구워먹어도 맛있고 그냥 먹어도 맛있어요. 다만 조금 더 쫄깃했으면 좋겠네요.',
    createdAt: new Date('2024-01-18T09:10:00'),
  },
  {
    id: 'review_sample5',
    productId: 4, // 도넛
    userId: 'test_user_5',
    userName: '정글레이즈',
    rating: 3,
    comment: '도넛은 괜찮은데 글레이즈가 좀 달아요. 커피 없이는 먹기 힘들 정도로 단맛이 강합니다. 단걸 좋아하시는 분들에게는 추천!',
    createdAt: new Date('2024-01-19T16:30:00'),
  },
  {
    id: 'review_sample6',
    productId: 5, // 머핀
    userId: 'test_user_6',
    userName: '한블루베리',
    rating: 5,
    comment: '블루베리 머핀 완전 대박이에요! 블루베리가 진짜 많이 들어있고 촉촉해서 너무 맛있어요. 건강한 재료 사용한 게 느껴져요.',
    createdAt: new Date('2024-01-20T11:15:00'),
  }
];

// Add to localStorage
localStorage.setItem('numaeng_reviews', JSON.stringify(sampleReviews));
console.log('Sample reviews added to localStorage!');
console.log('Refresh the page to see the reviews on product pages.');