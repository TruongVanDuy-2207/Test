window.APP_DATA = {
  categories: [
    { id: 'Áo thun', label: 'Áo thun', image: 'assets/c213a6698e247cf9.jpg' },
    { id: 'Áo sơ mi', label: 'Áo sơ mi', image: 'assets/43949b8648ba8357.jpg' },
    { id: 'Quần dài', label: 'Quần dài', image: 'assets/e53a19650cb042a3.jpg' },
    { id: 'Áo khoác', label: 'Áo khoác', image: 'assets/78c59da37b023d81.jpg' }
  ],

  colorSwatches: {
    'Kem': 'assets/93d4536da1af9239.svg',
    'Đen': 'assets/54a2195029765cdb.svg',
    'Nâu': 'assets/4b488dfa03db0d44.svg',
    'Xanh denim': 'assets/54a2195029765cdb.svg'
  },

  products: [
    {
      id: 'ao-thun-basic-oversize',
      name: 'Áo thun Basic Oversize',
      category: 'Áo thun',
      group: 'Áo và áo khoác',
      price: 199000,
      oldPrice: 249000,
      discount: '-20%',
      images: ['assets/c213a6698e247cf9.jpg', 'assets/778a8edad0d2f1bb.jpg'],
      colors: ['Kem', 'Đen', 'Nâu'],
      sizes: ['S', 'M', 'L', 'XL'],
      defaultColor: 'Kem',
      defaultSize: 'M',
      rating: '4,8 / 5',
      reviewCount: 24,
      description:
        'Cotton mềm, thoáng, phom rộng với vai rơi tự nhiên. Dễ phối cùng quần jeans hoặc jogger cho những ngày cần mặc nhanh mà vẫn chỉn chu. Giặt lạnh và phơi nơi thoáng mát.',
      review: {
        stars: '★★★★★  5,0',
        text: 'Áo mềm và dày vừa phải. Mình cao 1m68 chọn M mặc rộng đẹp.',
        author: 'Minh Anh  ·  Đã mua hàng'
      },
      isNew: true,
      isBestSeller: true,
      orderIndex: 1
    },
    {
      id: 'ao-so-mi-casual',
      name: 'Áo sơ mi Casual',
      category: 'Áo sơ mi',
      group: 'Áo và áo khoác',
      price: 259000,
      oldPrice: 299000,
      discount: '-13%',
      images: ['assets/43949b8648ba8357.jpg', 'assets/778a8edad0d2f1bb.jpg'],
      colors: ['Kem', 'Đen', 'Nâu'],
      sizes: ['S', 'M', 'L', 'XL'],
      defaultColor: 'Kem',
      defaultSize: 'M',
      rating: '4,9 / 5',
      reviewCount: 19,
      description:
        'Chất liệu oxford nhẹ thoáng, ít nhăn, phom suông thanh lịch phù hợp cả đi học, đi làm lẫn dạo phố cuối tuần.',
      review: {
        stars: '★★★★★  5,0',
        text: 'Vải mặc mát, đường may gọn gàng, phối với quần jeans rất hợp.',
        author: 'Gia Bảo  ·  Đã mua hàng'
      },
      isNew: true,
      isBestSeller: false,
      orderIndex: 2
    },
    {
      id: 'quan-jeans-straight',
      name: 'Quần Jeans Straight',
      category: 'Quần dài',
      group: 'Quần dài',
      price: 349000,
      oldPrice: null,
      discount: null,
      images: ['assets/e53a19650cb042a3.jpg'],
      colors: ['Xanh denim', 'Đen', 'Kem'],
      sizes: ['29', '30', '31', '32'],
      defaultColor: 'Xanh denim',
      defaultSize: '30',
      rating: '4,8 / 5',
      reviewCount: 31,
      description:
        'Denim đứng phom vừa vặn, ống suông cổ điển giúp tôn dáng và dễ kết hợp với áo thun hoặc áo sơ mi hằng ngày.',
      review: {
        stars: '★★★★★  5,0',
        text: 'Quần lên dáng thẳng đẹp, vải dày dặn nhưng mặc vẫn thoải mái.',
        author: 'Thảo Vy  ·  Đã mua hàng'
      },
      isNew: true,
      isBestSeller: true,
      orderIndex: 3
    },
    {
      id: 'ao-khoac-denim',
      name: 'Áo khoác Denim',
      category: 'Áo khoác',
      group: 'Áo và áo khoác',
      price: 459000,
      oldPrice: 529000,
      discount: '-13%',
      images: ['assets/78c59da37b023d81.jpg'],
      colors: ['Xanh denim', 'Đen', 'Nâu'],
      sizes: ['S', 'M', 'L', 'XL'],
      defaultColor: 'Xanh denim',
      defaultSize: 'L',
      rating: '4,9 / 5',
      reviewCount: 16,
      description:
        'Áo khoác denim wash nhẹ, hai túi ngực tiện dụng và phom boxy trẻ trung cho những ngày se lạnh hoặc khoác ngoài áo thun.',
      review: {
        stars: '★★★★★  5,0',
        text: 'Khoác lên rất đứng dáng, màu denim đậm dễ phối đồ.',
        author: 'Hoàng Nam  ·  Đã mua hàng'
      },
      isNew: true,
      isBestSeller: false,
      orderIndex: 4
    },
    {
      id: 'quan-jogger-basic',
      name: 'Quần Jogger Basic',
      category: 'Quần dài',
      group: 'Quần dài',
      price: 299000,
      oldPrice: null,
      discount: null,
      images: ['assets/7d9641c4c88f1b6c.jpg'],
      colors: ['Đen', 'Kem', 'Nâu'],
      sizes: ['S', 'M', 'L', 'XL'],
      defaultColor: 'Đen',
      defaultSize: 'M',
      rating: '4,7 / 5',
      reviewCount: 22,
      description:
        'Nỉ da cá co giãn nhẹ, bo gấu gọn gàng và dây rút cạp thoải mái cho vận động và di chuyển cả ngày.',
      review: {
        stars: '★★★★★  4,8',
        text: 'Chất vải mềm, mặc đi học hay đi chơi đều gọn gàng.',
        author: 'Tuấn Kiệt  ·  Đã mua hàng'
      },
      isNew: false,
      isBestSeller: true,
      orderIndex: 5
    },
    {
      id: 'ao-polo-classic',
      name: 'Áo Polo Classic',
      category: 'Áo thun',
      group: 'Áo và áo khoác',
      price: 229000,
      oldPrice: 279000,
      discount: '-18%',
      images: ['assets/208b112df8183ee1.jpg'],
      colors: ['Kem', 'Nâu', 'Đen'],
      sizes: ['S', 'M', 'L', 'XL'],
      defaultColor: 'Kem',
      defaultSize: 'M',
      rating: '4,8 / 5',
      reviewCount: 28,
      description:
        'Vải cá sấu cotton thoáng khí với cổ dệt đứng phom, mang lại vẻ gọn gàng và năng động trong mọi hoàn cảnh.',
      review: {
        stars: '★★★★★  5,0',
        text: 'Cổ áo không bị nhão sau khi giặt, màu kem mặc rất sáng da.',
        author: 'Quốc Huy  ·  Đã mua hàng'
      },
      isNew: false,
      isBestSeller: true,
      orderIndex: 6
    },
    {
      id: 'ao-thun-cotton-dang-rong',
      name: 'Áo thun Cotton Dáng Rộng',
      category: 'Áo thun',
      group: 'Áo và áo khoác',
      price: 219000,
      oldPrice: null,
      discount: null,
      images: ['assets/e84465f6bee06c3e.jpg'],
      colors: ['Nâu', 'Kem', 'Đen'],
      sizes: ['S', 'M', 'L', 'XL'],
      defaultColor: 'Nâu',
      defaultSize: 'M',
      rating: '4,8 / 5',
      reviewCount: 14,
      description:
        'Cotton 100% thấm hút mồ hôi tốt, bảng màu trung tính dễ chịu, phù hợp phối layer hoặc mặc đơn giản hằng ngày.',
      review: {
        stars: '★★★★★  4,9',
        text: 'Áo mặc mát và nhẹ, màu đẹp đúng như ảnh.',
        author: 'Lan Phương  ·  Đã mua hàng'
      },
      isNew: false,
      isBestSeller: false,
      orderIndex: 7
    },
    {
      id: 'quan-jeans-xanh-nhat',
      name: 'Quần Jeans Xanh Nhạt',
      category: 'Quần dài',
      group: 'Quần dài',
      price: 329000,
      oldPrice: null,
      discount: null,
      images: ['assets/aa1e4e8a303b231c.jpg'],
      colors: ['Xanh denim', 'Kem', 'Đen'],
      sizes: ['29', '30', '31', '32'],
      defaultColor: 'Xanh denim',
      defaultSize: '30',
      rating: '4,9 / 5',
      reviewCount: 17,
      description:
        'Denim wash sáng tự nhiên, phom ống rộng thoải mái mang lại cảm giác phóng khoáng và dễ phối cùng áo phông.',
      review: {
        stars: '★★★★★  5,0',
        text: 'Màu xanh nhạt rất trẻ trung, mặc tôn chiều cao.',
        author: 'Ngọc Hân  ·  Đã mua hàng'
      },
      isNew: false,
      isBestSeller: false,
      orderIndex: 8
    }
  ],

  coupons: {
    '7MOUTAINS': 30000,
    'CHAO10': 30000
  },

  provinces: {
    'TP. Hồ Chí Minh': ['Quận 1', 'Quận 3', 'Quận 5', 'Quận 7', 'Quận 10', 'Bình Thạnh', 'Phú Nhuận', 'TP. Thủ Đức'],
    'Hà Nội': ['Ba Đình', 'Hoàn Kiếm', 'Đống Đa', 'Cầu Giấy', 'Hai Bà Trưng', 'Thanh Xuân'],
    'Đà Nẵng': ['Hải Châu', 'Thanh Khê', 'Sơn Trà', 'Ngũ Hành Sơn'],
    'Cần Thơ': ['Ninh Kiều', 'Bình Thủy', 'Cái Răng']
  },

  sampleUser: {
    name: 'Nguyễn Minh Anh',
    email: 'minhanh@example.com',
    phone: '090 123 4567',
    password: 'minhanh123',
    province: 'TP. Hồ Chí Minh',
    district: 'Quận 3',
    street: '24 Nguyễn Đình Chiểu, Phường 6',
    fullAddress: '24 Nguyễn Đình Chiểu, Phường 6, Quận 3, TP. Hồ Chí Minh'
  },

  initialCart: [
    {
      productId: 'ao-thun-basic-oversize',
      color: 'Kem',
      size: 'M',
      qty: 1
    },
    {
      productId: 'quan-jeans-straight',
      color: 'Xanh denim',
      size: '30',
      qty: 1
    }
  ],

  initialOrders: [
    {
      code: '#7M260615',
      date: '15/06/2026',
      statusKey: 'pending',
      statusLabel: 'Chờ xác nhận',
      description: 'Đơn hàng đang chờ cửa hàng xác nhận.',
      itemCount: 2,
      itemsSummary: 'Áo thun Basic Oversize và Quần Jeans Straight',
      total: 573000,
      productId: 'ao-thun-basic-oversize'
    },
    {
      code: '#7M260612',
      date: '12/06/2026',
      statusKey: 'shipping',
      statusLabel: 'Đang giao',
      description: 'Đơn hàng đang trên đường giao đến bạn.',
      itemCount: 1,
      itemsSummary: 'Áo Polo Classic',
      total: 254000,
      productId: 'ao-polo-classic'
    },
    {
      code: '#7M260530',
      date: '30/05/2026',
      statusKey: 'done',
      statusLabel: 'Đã giao',
      description: 'Đơn hàng đã được giao tới địa chỉ của bạn.',
      itemCount: 1,
      itemsSummary: 'Áo khoác Denim',
      total: 484000,
      productId: 'ao-khoac-denim'
    },
    {
      code: '#7M260521',
      date: '21/05/2026',
      statusKey: 'cancel',
      statusLabel: 'Đã hủy',
      description: 'Đơn hàng đã hủy và không phát sinh thanh toán.',
      itemCount: 1,
      itemsSummary: 'Quần Jogger Basic',
      total: 324000,
      productId: 'quan-jogger-basic'
    }
  ]
};
