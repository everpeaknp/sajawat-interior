
import { roomFolders } from "./room-folders"

export const rooms = [
  {
    id: 'wardrobe-dressing',
    title: 'Wardrobe & Dressing',
    category: 'bedroom',
    filter: 'home',
    tags: ['Wardrobe', 'Mirror', 'Storage'],
    height: 'medium',
    description: 'Glass wardrobes and floating dressers with round mirrors.',
    image: '/images/work/dressing-01.jpg',
    galleryImages: roomFolders.find(folder => folder.id === 'wardrobe-dressing')!.photos.map(photo => photo.src)
  },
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
    description: 'Arrange sofas for conversation and leave a clear path to the windows.',
    image: '/images/work/living-01.jpg',
    galleryImages: roomFolders.find(folder => folder.id === 'living-room')!.photos.map(photo => photo.src)
  },
  {
    id: 'dining-room',
    title: 'Dining & Staircase',
    category: 'kitchen',
    filter: 'home',
    tags: ['Elegant', 'Hosting', 'Traditional'],
    height: 'wide',
    description: 'Check the space behind each chair when everyone is at the table.',
    image: '/images/work/dining-01.jpg',
    galleryImages: roomFolders.find(folder => folder.id === 'dining-room')!.photos.map(photo => photo.src)
  },
  {
    id: 'bedroom',
    title: 'Bedroom',
    category: 'bedroom',
    filter: 'home',
    tags: ['Calm', 'Minimal', 'Retreat'],
    height: 'medium',
    description: 'Plan bedside lighting and wardrobe doors around the way you move through the room.',
    image: '/images/work/bedroom-01.jpg',
    galleryImages: roomFolders.find(folder => folder.id === 'bedroom')!.photos.map(photo => photo.src)
  },
  {
    id: 'kitchen',
    title: 'Kitchen',
    category: 'kitchen',
    filter: 'home',
    tags: ['Functional', 'Contemporary', 'Warm'],
    height: 'medium',
    description: 'Compare corner units, pull-outs and islands for one or two people cooking.',
    image: '/images/work/kitchen-01.jpg',
    galleryImages: roomFolders.find(folder => folder.id === 'kitchen')!.photos.map(photo => photo.src)
  },
  {
    id: 'bathroom',
    title: 'Bathroom',
    category: 'bathroom',
    filter: 'home',
    tags: ['Spa', 'Clean', 'Relaxing'],
    height: 'tall',
    description: 'Keep towels close to the shower and toiletries within reach of the basin.',
    image: '/images/work/dressing-01.jpg',
    galleryImages: ['/images/work/dressing-01.jpg', '/images/work/dressing-04.jpg']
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
    description: 'Leave a patch of floor for play and tuck games under a window seat.',
    image: '/images/work/living-07.jpg',
    galleryImages: ['/images/work/living-07.jpg', '/images/work/living-08.jpg']
  },
  {
    id: 'home-office',
    title: 'Home Office',
    category: 'office',
    filter: 'family',
    tags: ['Focused', 'Modern', 'Ergonomic'],
    height: 'wide',
    description: 'Turn the desk sideways to the window to cut glare on your screen.',
    image: '/images/work/living-05.jpg',
    galleryImages: ['/images/work/living-05.jpg', '/images/work/living-11.jpg']
  },
  {
    id: 'kids-room',
    title: 'Kids Bedroom',
    category: 'bedroom',
    filter: 'family',
    tags: ['Playful', 'Creative', 'Comfortable'],
    height: 'medium',
    description: 'Low shelves put toys in reach. A desk by the window leaves space to play.',
    image: '/images/work/bedroom-11.jpg',
    galleryImages: ['/images/work/bedroom-11.jpg', '/images/work/bedroom-03.jpg']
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
    description: 'Give customers a spot to wait for coffee away from the entrance.',
    image: '/images/work/kitchen-07.jpg',
    galleryImages: ['/images/work/kitchen-07.jpg', '/images/work/kitchen-03.jpg']
  },
  {
    id: 'restaurant',
    title: 'Restaurant',
    category: 'commercial',
    filter: 'business',
    tags: ['Dining', 'Atmospheric', 'Statement'],
    height: 'medium',
    description: 'Trace the walk from kitchen to table before settling on a seating plan.',
    image: '/images/work/dining-03.jpg',
    galleryImages: ['/images/work/dining-03.jpg', '/images/work/dining-04.jpg']
  },
  {
    id: 'office-space',
    title: 'Office Space',
    category: 'office',
    filter: 'business',
    tags: ['Collaborative', 'Professional', 'Flexible'],
    height: 'tall',
    description: 'Group desks by team and give calls a separate place away from the desks.',
    image: '/images/work/living-10.jpg',
    galleryImages: ['/images/work/living-10.jpg', '/images/work/living-02.jpg']
  },
  {
    id: 'lounge',
    title: 'Lounge',
    category: 'living',
    filter: 'home',
    tags: ['Relaxed', 'Layered', 'Welcoming'],
    height: 'medium',
    description: 'Pair a low seat with a reading light and a small table for tea.',
    image: '/images/work/living-03.jpg',
    galleryImages: ['/images/work/living-03.jpg', '/images/work/living-09.jpg']
  },
  {
    id: 'entertainment-room',
    title: 'Entertainment Room',
    category: 'living',
    filter: 'home',
    tags: ['Media', 'Comfort', 'Social'],
    height: 'large',
    description: 'Try the view of the screen from every seat. Leave a path behind the sofa.',
    image: '/images/work/living-11.jpg',
    galleryImages: ['/images/work/living-11.jpg', '/images/work/living-05.jpg']
  },
  {
    id: 'master-suite',
    title: 'Master Bedroom',
    category: 'bedroom',
    filter: 'home',
    tags: ['Restful', 'Tailored', 'Private'],
    height: 'large',
    description: 'Use a run of wardrobes to separate the bed from a dressing area.',
    image: '/images/work/bedroom-02.jpg',
    galleryImages: ['/images/work/bedroom-02.jpg', '/images/work/bedroom-04.jpg']
  },
  {
    id: 'guest-bedroom',
    title: 'Guest Bedroom',
    category: 'bedroom',
    filter: 'home',
    tags: ['Comfortable', 'Welcoming', 'Practical'],
    height: 'medium',
    description: 'A shelf for a suitcase can double as a bench when guests leave.',
    image: '/images/work/bedroom-03.jpg',
    galleryImages: ['/images/work/bedroom-03.jpg', '/images/work/bedroom-05.jpg']
  },
  {
    id: 'single-bedroom',
    title: 'Single Bedroom',
    category: 'bedroom',
    filter: 'home',
    tags: ['Compact', 'Personal', 'Calm'],
    height: 'medium',
    description: 'A narrow desk beside the bed can serve as a nightstand, too.',
    image: '/images/work/bedroom-05.jpg',
    galleryImages: ['/images/work/bedroom-05.jpg', '/images/work/bedroom-11.jpg']
  },
  {
    id: 'open-kitchen',
    title: 'Open Kitchen',
    category: 'kitchen',
    filter: 'home',
    tags: ['Open-plan', 'Functional', 'Social'],
    height: 'wide',
    description: 'Face the prep counter towards the table so the cook can join the conversation.',
    image: '/images/work/kitchen-02.jpg',
    galleryImages: ['/images/work/kitchen-02.jpg', '/images/work/kitchen-09.jpg']
  },
  {
    id: 'kitchen-dining-area',
    title: 'Kitchen & Dining Area',
    category: 'kitchen',
    filter: 'home',
    tags: ['Connected', 'Family', 'Functional'],
    height: 'wide',
    description: 'Keep everyday plates and glasses between the kitchen and the table.',
    image: '/images/work/kitchen-03.jpg',
    galleryImages: ['/images/work/kitchen-03.jpg', '/images/work/kitchen-01.jpg']
  },
  {
    id: 'master-bathroom',
    title: 'Master Bathroom',
    category: 'bathroom',
    filter: 'home',
    tags: ['Spa', 'Refined', 'Relaxing'],
    height: 'tall',
    description: 'Give each person a drawer and leave a shared stretch of counter by the basin.',
    image: '/images/work/dressing-01.jpg',
    galleryImages: ['/images/work/dressing-01.jpg', '/images/work/dressing-04.jpg']
  },
  {
    id: 'guest-bathroom',
    title: 'Guest Bathroom',
    category: 'bathroom',
    filter: 'home',
    tags: ['Welcoming', 'Practical', 'Clean'],
    height: 'medium',
    description: 'A clear shelf and an extra hook give guests space to unpack.',
    image: '/images/work/dressing-04.jpg',
    galleryImages: ['/images/work/dressing-04.jpg', '/images/work/dressing-01.jpg']
  },
  {
    id: 'powder-room',
    title: 'Powder Room',
    category: 'bathroom',
    filter: 'home',
    tags: ['Compact', 'Distinctive', 'Practical'],
    height: 'medium',
    description: 'A shallow basin leaves more room for the door to swing open.',
    image: '/images/work/dressing-04.jpg',
    galleryImages: ['/images/work/dressing-04.jpg', '/images/work/dressing-01.jpg']
  },
  {
    id: 'study-room',
    title: 'Study Room',
    category: 'office',
    filter: 'family',
    tags: ['Focused', 'Organized', 'Quiet'],
    height: 'medium',
    description: 'Keep books beside the desk and angle the lamp away from your writing hand.',
    image: '/images/work/living-02.jpg',
    galleryImages: ['/images/work/living-02.jpg', '/images/work/living-05.jpg']
  },
  {
    id: 'creative-workspace',
    title: 'Creative Workspace',
    category: 'office',
    filter: 'family',
    tags: ['Flexible', 'Expressive', 'Inspiring'],
    height: 'wide',
    description: 'Store tools along the wall to keep the full worktable free for large projects.',
    image: '/images/work/living-06.jpg',
    galleryImages: ['/images/work/living-06.jpg', '/images/work/living-10.jpg']
  },
  {
    id: 'hotel-lobby',
    title: 'Hotel Lobby',
    category: 'commercial',
    filter: 'business',
    tags: ['Hospitality', 'Welcoming', 'Distinctive'],
    height: 'large',
    description: 'Make the desk visible from the entrance and leave space for luggage beside each seat.',
    image: '/images/work/dining-01.jpg',
    galleryImages: ['/images/work/dining-01.jpg', '/images/work/dining-04.jpg']
  },
  {
    id: 'office-reception',
    title: 'Office Reception',
    category: 'commercial',
    filter: 'business',
    tags: ['Professional', 'Welcoming', 'Functional'],
    height: 'wide',
    description: 'Place waiting chairs within sight of the desk and clear of the entrance.',
    image: '/images/work/living-09.jpg',
    galleryImages: ['/images/work/living-09.jpg', '/images/work/living-08.jpg']
  }
] as const
