
export const rooms = [
  // =========================
  // HOME SPACES
  // =========================
  {
    id: 'living-room',
    title: 'Living Room',
    category: 'living',
    filter: 'home',
    tags: ['Modern', 'Comfort', 'Social'],
    height: 'large',
    description: 'Transform your living space into a warm, inviting gathering place. From cozy minimalism to luxurious entertaining spaces, find the perfect style for your lifestyle.',
    image: '/images/luxury-living-room.png',
    galleryImages: [
      '/images/luxury-living-room-white-wall.png',
      '/design-ideas/nepali-biophilic.jpg'
    ]
  },
  {
    id: 'dining-room',
    title: 'Dining Room',
    category: 'kitchen',
    filter: 'home',
    tags: ['Elegant', 'Hosting', 'Traditional'],
    height: 'wide',
    description: 'Elevate your dining experience with elegant dining room designs. Create memorable spaces for family dinners and entertaining.',
    image: '/images/luxury-dining-room.png',
    galleryImages: [
      '/images/hero-interior-left-2.png',
      '/images/luxury-dining-room.png'
    ]
  },
  {
    id: 'bedroom',
    title: 'Bedroom',
    category: 'bedroom',
    filter: 'home',
    tags: ['Calm', 'Minimal', 'Retreat'],
    height: 'medium',
    description: 'Create your personal sanctuary with bedroom designs that prioritize comfort, tranquility, and personal style.',
    image: '/images/luxury-bedroom.png',
    galleryImages: [
      '/images/hero-interior-right-2.png',
      '/images/luxury-bedroom.png'
    ]
  },
  {
    id: 'kitchen',
    title: 'Kitchen',
    category: 'kitchen',
    filter: 'home',
    tags: ['Functional', 'Contemporary', 'Warm'],
    height: 'medium',
    description: 'Design the heart of your home with functional, beautiful kitchen spaces, smart storage solutions, and stunning aesthetics.',
    image: '/images/luxury-kitchen.png',
    galleryImages: [
      '/images/b2401fa5-4eac-465f-b1f9-014aadc182ee.png',
      '/images/luxury-kitchen.png'
    ]
  },
  {
    id: 'bathroom',
    title: 'Bathroom',
    category: 'bathroom',
    filter: 'home',
    tags: ['Spa', 'Clean', 'Relaxing'],
    height: 'tall',
    description: 'Transform your bathroom into a spa-like retreat with luxurious fixtures, calming colors, and smart design.',
    image: '/images/rooms/bathroom-1.jpeg',
    galleryImages: [
      '/images/rooms/bathroom-1.jpeg',
      '/images/rooms/bathroom-2.jpeg'
    ]
  },

  // =========================
  // FAMILY & WORK
  // =========================
  {
    id: 'family-room',
    title: 'Family Room',
    category: 'living',
    filter: 'family',
    tags: ['Cozy', 'Family', 'Casual'],
    height: 'tall',
    description: 'Design comfortable and inviting family rooms for quality time together. Create spaces that bring families together in comfort and style.',
    image: '/images/luxury-living-room-white-wall.png',
    galleryImages: [
      '/images/hero-living-room.jpg',
      '/design-ideas/nepali-rustic.jpg'
    ]
  },
  {
    id: 'home-office',
    title: 'Home Office',
    category: 'office',
    filter: 'family',
    tags: ['Focused', 'Modern', 'Ergonomic'],
    height: 'wide',
    description: 'Create productive, inspiring workspaces at home with ergonomic design, natural lighting, and organizational solutions.',
    image: '/images/rooms/home-office-1.jpeg',
    galleryImages: [
      '/images/rooms/home-office-1.jpeg',
      '/images/rooms/home-office-2.jpeg'
    ]
  },
  {
    id: 'kids-room',
    title: 'Kids Room',
    category: 'bedroom',
    filter: 'family',
    tags: ['Playful', 'Creative', 'Comfortable'],
    height: 'medium',
    description: 'Create playful and inspiring spaces for children to learn, play, and grow.',
    image: '/images/rooms/kids-room-1.jpeg',
    galleryImages: [
      '/images/rooms/kids-room-1.jpeg',
      '/images/rooms/kids-room-2.jpeg'
    ]
  },

  // =========================
  // COMMERCIAL
  // =========================
  {
    id: 'cafe',
    title: 'Cafe',
    category: 'commercial',
    filter: 'business',
    tags: ['Social', 'Warm', 'Brand-led'],
    height: 'large',
    description: 'Design inviting cafe spaces that blend comfort with functionality and create atmospheres that keep customers coming back.',
    image: '/images/rooms/cafe-1.jpeg',
    galleryImages: [
      '/images/rooms/cafe-1.jpeg',
      '/images/rooms/cafe-2.jpeg'
    ]
  },
  {
    id: 'restaurant',
    title: 'Restaurant',
    category: 'commercial',
    filter: 'business',
    tags: ['Dining', 'Atmospheric', 'Statement'],
    height: 'medium',
    description: 'Create memorable dining experiences with restaurant interiors that enhance every culinary journey.',
    image: '/images/rooms/restaurant-1.jpeg',
    galleryImages: [
      '/images/rooms/restaurant-1.jpeg',
      '/images/rooms/restaurant-2.jpeg'
    ]
  },
  {
    id: 'office-space',
    title: 'Office Space',
    category: 'office',
    filter: 'business',
    tags: ['Collaborative', 'Professional', 'Flexible'],
    height: 'tall',
    description: 'Design productive and inspiring commercial office spaces with modern layouts, collaborative areas, and professional aesthetics.',
    image: '/images/rooms/office-space-1.jpeg',
    galleryImages: [
      '/images/rooms/office-space-1.jpeg',
      '/images/rooms/office-space-2.jpeg'
    ]
  }
] as const
