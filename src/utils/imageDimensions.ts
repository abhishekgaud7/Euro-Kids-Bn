export interface ImageDimensions {
  width: number;
  height: number;
}

export const IMAGE_DIMENSIONS: Record<string, ImageDimensions> = {
  '/images/eurokids-logo.jpg': { width: 740, height: 558 },
  '/images/eurokids-logo.png': { width: 740, height: 558 },
  '/images/eurokids-mascot.jpg': { width: 245, height: 320 },
  '/images/feedbacks/curriculum-heureka.jpeg': { width: 1200, height: 1600 },
  '/images/feedbacks/feedback-madhav.jpeg': { width: 1200, height: 1600 },
  '/images/feedbacks/feedback-mayansh.jpeg': { width: 1200, height: 1600 },
  '/images/feedbacks/feedback-takshvi.jpeg': { width: 1200, height: 1600 },
  '/images/feedbacks/feedback-vedant.jpeg': { width: 1200, height: 1600 },
  '/images/feedbacks/school-flyer.jpeg': { width: 1200, height: 1600 },
  '/images/gallery/activity-blue-day.jpg': { width: 768, height: 1024 },
  '/images/gallery/activity-pyramid-abacus-play.jpg': { width: 1024, height: 681 },
  '/images/gallery/activity-raksha-bandhan.jpg': { width: 768, height: 1024 },
  '/images/gallery/activity-wooden-blocks.jpg': { width: 576, height: 1024 },
  '/images/gallery/campus-indoor-play-slide.jpg': { width: 1024, height: 681 },
  '/images/gallery/campus-soft-play-gym.jpg': { width: 681, height: 1024 },
  '/images/gallery/classroom-balance-toy.jpg': { width: 768, height: 1024 },
  '/images/gallery/classroom-blue-day-group.jpg': { width: 576, height: 1024 },
  '/images/gallery/classroom-learning-hall.jpg': { width: 1024, height: 681 },
  '/images/gallery/classroom-montessori-setup.jpg': { width: 1024, height: 681 },
  '/images/gallery/classroom-practice-tables.jpg': { width: 1024, height: 681 },
  '/images/gallery/classroom-puzzle-learning.jpg': { width: 681, height: 1024 },
  '/images/gallery/classroom-rainbow-learning-group.jpg': { width: 1024, height: 681 },
  '/images/gallery/classroom-resource-shelves.jpg': { width: 1024, height: 681 },
  '/images/gallery/curriculum-montessori-kits.jpg': { width: 1024, height: 681 },
  '/images/slider/slide1.jpg': { width: 438, height: 1024 },
  '/images/slider/slide2.jpg': { width: 768, height: 1024 },
  '/images/slider/slide3.jpg': { width: 768, height: 1024 },
  '/images/slider/slide4.jpg': { width: 575, height: 1024 },
  '/images/slider/slide5.jpg': { width: 438, height: 1024 },
  '/images/slider/slide6.jpg': { width: 1024, height: 681 },
  '/images/slider/slide7.jpg': { width: 1024, height: 681 },
  '/images/slider/slide8.jpg': { width: 681, height: 1024 },
  '/images/slider/slide9.jpg': { width: 681, height: 1024 },
  '/images/slider/slide10.jpg': { width: 1024, height: 681 }
};

export const getImageDimensions = (src: string): ImageDimensions | undefined => IMAGE_DIMENSIONS[src];
