export interface Facility {
  title: string;
  image: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  name: string;
  role: string;
  message: string;
  avatar: string;
}

export interface Event {
  title: string;
  date: string;
  image: string;
  description: string;
  category: string;
}

export interface FacultyMember {
  name: string;
  designation: string;
  photo: string;
  qualification: string;
  department: string;
}

export interface Download {
  title: string;
  file: string;
  category: string;
  size: string;
}

export interface Career {
  title: string;
  department: string;
  type: string;
  description: string;
  qualifications: string[];
  deadline: string;
}

export interface Announcement {
  text: string;
  type: "info" | "urgent" | "event";
}

export interface NoticeItem {
  title: string;
  date: string;
  description: string;
}

export interface AcademicLevel {
  title: string;
  grades: string;
  description: string;
  image: string;
}

export interface AdmissionStep {
  step: number;
  title: string;
  description: string;
}

export interface WhyChooseItem {
  title: string;
  description: string;
  icon: string;
}

export interface SocialLinks {
  facebook: string;
  instagram: string;
  youtube: string;
  twitter: string;
}

export interface SchoolData {
  schoolName: string;
  tagline: string;
  logo: string;
  primaryColor: string;
  secondaryColor: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  whatsappNumber: string;
  mapEmbedUrl: string;
  principalName: string;
  principalPhoto: string;
  principalMessage: string;

  heroImages: string[];

  about: {
    title: string;
    description: string;
    mission: string;
    vision: string;
    history: string;
    image: string;
  };

  stats: {
    students: string;
    teachers: string;
    classrooms: string;
    years: string;
  };

  whyChooseUs: WhyChooseItem[];

  facilities: Facility[];

  academics: {
    description: string;
    levels: AcademicLevel[];
    methodology: string[];
  };

  admissions: {
    description: string;
    steps: AdmissionStep[];
    documents: string[];
    agePolicy: string;
    brochureLink: string;
  };

  faculty: FacultyMember[];

  events: Event[];

  gallery: {
    image: string;
    category: string;
    title: string;
  }[];

  testimonials: Testimonial[];

  mandatoryDisclosure: {
    category: string;
    items: { label: string; value: string }[];
  }[];

  downloads: Download[];

  careers: Career[];

  announcements: Announcement[];

  notices: NoticeItem[];

  socialLinks: SocialLinks;

  ctaSection: {
    title: string;
    description: string;
    buttonText: string;
    buttonLink: string;
  };
}
