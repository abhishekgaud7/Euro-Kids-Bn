import React, { createContext, useContext, useState, useEffect } from 'react';
import { Enquiry, Testimonial, GalleryImage, SchoolInfo } from '../types';
import { TESTIMONIALS, GALLERY_ITEMS, SCHOOL_INFO } from '../data/schoolData';
import toast from 'react-hot-toast';

interface DataContextType {
  schoolInfo: SchoolInfo;
  updateSchoolInfo: (newInfo: Partial<SchoolInfo>) => void;
  enquiries: Enquiry[];
  addEnquiry: (enquiry: Omit<Enquiry, 'id' | 'date' | 'status'>) => void;
  updateEnquiryStatus: (id: string, status: Enquiry['status']) => void;
  deleteEnquiry: (id: string) => void;
  testimonials: Testimonial[];
  addTestimonial: (testimonial: Omit<Testimonial, 'id' | 'date'> & { date?: string }) => void;
  updateTestimonial: (id: string, updatedFields: Partial<Testimonial>) => void;
  deleteTestimonial: (id: string) => void;
  galleryItems: GalleryImage[];
  addGalleryImage: (item: Omit<GalleryImage, 'id'>) => void;
  updateGalleryImage: (id: string, updatedFields: Partial<GalleryImage>) => void;
  deleteGalleryImage: (id: string) => void;
  isBookVisitOpen: boolean;
  openBookVisit: () => void;
  closeBookVisit: () => void;
  isEnquiryDrawerOpen: boolean;
  openEnquiryDrawer: () => void;
  closeEnquiryDrawer: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const readStorage = <T,>(key: string, fallback: T, isValid: (value: unknown) => value is T): T => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    return isValid(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
};

const isNonNullObject = (value: unknown): value is SchoolInfo =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isArray = <T,>(value: unknown): value is T[] => Array.isArray(value);

const sanitizeText = (value: string | undefined, maxLength = 500): string =>
  (value ?? '').replace(/[<>]/g, '').trim().slice(0, maxLength);

export const sanitizeImageSrc = (src?: string): string | undefined => {
  if (!src) return undefined;
  const trimmed = src.trim();
  if (
    trimmed.startsWith('/images/') ||
    trimmed.startsWith('https://') ||
    /^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/.test(trimmed)
  ) {
    return trimmed;
  }
  return undefined;
};

const INITIAL_ENQUIRIES: Enquiry[] = [
  {
    id: 'enq-101',
    childName: 'Aarav Sharma',
    parentName: 'Neha Sharma',
    phone: '+91 98261 23456',
    email: 'neha.sharma@example.com',
    program: 'Nursery',
    childAge: '3.2 Years',
    dob: '2023-04-10',
    message: 'Interested in morning batch transport from Thatipur.',
    date: '2026-08-01',
    status: 'New'
  },
  {
    id: 'enq-102',
    childName: 'Pihu Dixit',
    parentName: 'Rajesh Dixit',
    phone: '+91 98930 87654',
    email: 'rajesh.dixit@example.com',
    program: 'Playgroup',
    childAge: '2.1 Years',
    dob: '2024-05-15',
    message: 'Would like to visit campus this Saturday for a walkthrough.',
    date: '2026-08-03',
    status: 'Visited'
  }
];

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [schoolInfo, setSchoolInfo] = useState<SchoolInfo>(() =>
    readStorage('eurokids_school_info', SCHOOL_INFO, isNonNullObject)
  );

  const [enquiries, setEnquiries] = useState<Enquiry[]>(() =>
    readStorage('eurokids_enquiries', INITIAL_ENQUIRIES, isArray<Enquiry>)
  );

  const [testimonials, setTestimonials] = useState<Testimonial[]>(() =>
    readStorage('eurokids_testimonials_v2', TESTIMONIALS, isArray<Testimonial>)
  );

  const [galleryItems, setGalleryItems] = useState<GalleryImage[]>(() =>
    readStorage('eurokids_gallery_v4', GALLERY_ITEMS, isArray<GalleryImage>)
  );

  const [isBookVisitOpen, setIsBookVisitOpen] = useState(false);
  const [isEnquiryDrawerOpen, setIsEnquiryDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('eurokids_school_info', JSON.stringify(schoolInfo));
    } catch {
      // Ignore storage quota errors.
    }
  }, [schoolInfo]);

  useEffect(() => {
    try {
      localStorage.setItem('eurokids_enquiries', JSON.stringify(enquiries));
    } catch {
      // Ignore storage quota errors.
    }
  }, [enquiries]);

  useEffect(() => {
    try {
      localStorage.setItem('eurokids_testimonials_v2', JSON.stringify(testimonials));
    } catch {
      // Ignore storage quota errors.
    }
  }, [testimonials]);

  useEffect(() => {
    try {
      localStorage.setItem('eurokids_gallery_v4', JSON.stringify(galleryItems));
    } catch {
      // Ignore storage quota errors.
    }
  }, [galleryItems]);

  const updateSchoolInfo = (newInfo: Partial<SchoolInfo>) => {
    setSchoolInfo((prev) => ({
      ...prev,
      ...newInfo,
      name: newInfo.name !== undefined ? sanitizeText(newInfo.name, 120) : prev.name,
      tagline: newInfo.tagline !== undefined ? sanitizeText(newInfo.tagline, 200) : prev.tagline,
      address: newInfo.address !== undefined ? sanitizeText(newInfo.address, 250) : prev.address,
      phone: newInfo.phone !== undefined ? sanitizeText(newInfo.phone, 30) : prev.phone,
      email: newInfo.email !== undefined ? sanitizeText(newInfo.email, 120) : prev.email,
      officeHours: newInfo.officeHours !== undefined ? sanitizeText(newInfo.officeHours, 100) : prev.officeHours
    }));
    toast.success('School profile updated successfully!');
  };

  const addEnquiry = (enquiryData: Omit<Enquiry, 'id' | 'date' | 'status'>) => {
    const newEnquiry: Enquiry = {
      ...enquiryData,
      childName: sanitizeText(enquiryData.childName, 100),
      parentName: sanitizeText(enquiryData.parentName, 100),
      phone: sanitizeText(enquiryData.phone, 25),
      email: enquiryData.email ? sanitizeText(enquiryData.email, 120) : undefined,
      program: sanitizeText(enquiryData.program, 60),
      locality: enquiryData.locality ? sanitizeText(enquiryData.locality, 100) : undefined,
      message: enquiryData.message ? sanitizeText(enquiryData.message, 600) : undefined,
      id: `enq-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      status: 'New'
    };
    setEnquiries((prev) => [newEnquiry, ...prev]);
    toast.success('Enquiry submitted! Our team will contact you shortly.');
  };

  const updateEnquiryStatus = (id: string, status: Enquiry['status']) => {
    setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
    toast.success(`Enquiry status updated to ${status}`);
  };

  const deleteEnquiry = (id: string) => {
    setEnquiries((prev) => prev.filter((e) => e.id !== id));
    toast.success('Enquiry deleted');
  };

  const addTestimonial = (data: Omit<Testimonial, 'id' | 'date'> & { date?: string }) => {
    const newTestimonial: Testimonial = {
      ...data,
      parentName: sanitizeText(data.parentName, 100),
      childNameAndGrade: sanitizeText(data.childNameAndGrade, 100),
      locality: sanitizeText(data.locality, 100),
      quote: sanitizeText(data.quote, 600),
      avatar: sanitizeImageSrc(data.avatar) || '',
      feedbackImage: sanitizeImageSrc(data.feedbackImage),
      rating: Math.min(5, Math.max(1, Math.round(data.rating || 5))),
      id: `t-${Date.now()}`,
      date: data.date || new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      isApproved: true
    };
    setTestimonials((prev) => [newTestimonial, ...prev]);
    toast.success('Feedback added successfully!');
  };

  const updateTestimonial = (id: string, updatedFields: Partial<Testimonial>) => {
    const sanitizedFields: Partial<Testimonial> = { ...updatedFields };
    if ('feedbackImage' in updatedFields) {
      sanitizedFields.feedbackImage = sanitizeImageSrc(updatedFields.feedbackImage);
    }
    if (updatedFields.parentName !== undefined) {
      sanitizedFields.parentName = sanitizeText(updatedFields.parentName, 100);
    }
    if (updatedFields.quote !== undefined) {
      sanitizedFields.quote = sanitizeText(updatedFields.quote, 600);
    }
    setTestimonials((prev) => prev.map((t) => (t.id === id ? { ...t, ...sanitizedFields } : t)));
    toast.success('Feedback updated successfully!');
  };

  const deleteTestimonial = (id: string) => {
    setTestimonials((prev) => prev.filter((t) => t.id !== id));
    toast.success('Testimonial removed');
  };

  const addGalleryImage = (data: Omit<GalleryImage, 'id'>) => {
    const safeImage = sanitizeImageSrc(data.image);
    if (!safeImage) {
      toast.error('Invalid image format.');
      return;
    }
    const newItem: GalleryImage = {
      title: sanitizeText(data.title, 120),
      category: sanitizeText(data.category, 60),
      caption: sanitizeText(data.caption, 240),
      image: safeImage,
      id: `g-${Date.now()}`
    };
    setGalleryItems((prev) => [newItem, ...prev]);
    toast.success('Gallery photo added successfully!');
  };

  const updateGalleryImage = (id: string, updatedFields: Partial<GalleryImage>) => {
    const sanitizedFields: Partial<GalleryImage> = { ...updatedFields };
    if (updatedFields.image !== undefined) {
      const safeImage = sanitizeImageSrc(updatedFields.image);
      if (!safeImage) {
        toast.error('Invalid image format.');
        return;
      }
      sanitizedFields.image = safeImage;
    }
    setGalleryItems((prev) => prev.map((g) => (g.id === id ? { ...g, ...sanitizedFields } : g)));
    toast.success('Gallery photo replaced successfully!');
  };

  const deleteGalleryImage = (id: string) => {
    setGalleryItems((prev) => prev.filter((g) => g.id !== id));
    toast.success('Photo deleted from gallery');
  };

  return (
    <DataContext.Provider
      value={{
        schoolInfo,
        updateSchoolInfo,
        enquiries,
        addEnquiry,
        updateEnquiryStatus,
        deleteEnquiry,
        testimonials,
        addTestimonial,
        updateTestimonial,
        deleteTestimonial,
        galleryItems,
        addGalleryImage,
        updateGalleryImage,
        deleteGalleryImage,
        isBookVisitOpen,
        openBookVisit: () => setIsBookVisitOpen(true),
        closeBookVisit: () => setIsBookVisitOpen(false),
        isEnquiryDrawerOpen,
        openEnquiryDrawer: () => setIsEnquiryDrawerOpen(true),
        closeEnquiryDrawer: () => setIsEnquiryDrawerOpen(false)
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
