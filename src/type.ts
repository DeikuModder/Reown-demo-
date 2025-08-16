export interface Request {
  id: string;
  title: string;
  partner: string;
  date?: string;
  description?: string;
  status: "pending" | "approved" | "rejected";
  actionBy?: string;
}

export interface UserData {
  username: string;
  id: string;
  role: "user" | "admin" | "partner";
  password: string;
  email: string;
  birthDate: Date;
  nationality: string;
  avatar?: string;
  website?: string;
  interests?: string[];
  agreedtermsservices?: false;
  isPartnershipFinished?: boolean;
  favouriteServices?: string[]; // Add this line
}

export interface UserDataFromRequest extends Omit<UserData, "id"> {
  _id: string;
  favouriteServices?: string[]; // Add this line
}

export interface BaseRequest {
  username: string;
  status: "pending" | "rejected" | "approved";
  decidedBy: string;
  user_id: string;
  _id: string;
  reason?: string;
  createdAt?: string;
}

export interface MeetingRequest extends BaseRequest {
  title: string;
  description: string;
  admin_id: string;
}

export interface ServiceRequest extends BaseRequest {
  service_requested: string;
  subtitle: string;
}

export interface NetworkingRequest extends BaseRequest {
  project_name: string;
  subtitle: string;
}

export interface Partner {
  _id: string;
  name: string;
  description: string;
  avatar: string;
  categories: string[];
  businessPhone: string;
  businessEmail: string;
  status: "active" | "inactive";
  serviceCount: number;
  stars: number;
  userId: string;
  token?: IToken;
  network?: string;
  softcap?: number;
  backers?: string[];
  website?: string;
}
interface IToken {
  name: string;
}

export type PartnerPageResponse = {
  partners: Partner[];
  page: number;
  totalPages: number;
  totalPartners: number;
};

export type RequestPageResponse<T> = {
  requests: T[];
  page: number;
  totalPages: number;
  totalRequests: number;
  hasMore?: boolean; // Optional for pagination
};

export interface Event {
  id: string;
  title: string;
  madeBy: string;
  description?: string;
}

export interface HotpickItem {
  id: number;
  title: string;
  avt: string;
  create: string;
  img: string;
  price: string;
}

export interface PaymentPlan {
  price: number;
  priceForPartners: number;
  features: string[];
  description: string;
  title: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface UserService {
  _id: string;
  title: string;
  description: string;
  image: string;
  price: string;
  priceForPartners: string; // Optional for admin-created services
  category: string;
  ownerdata: {
    id: string;
    partner_id: string; // Optional for admin-created services
    username: string;
    website: string;
    avatar: string;
  };
  status: "active" | "inactive";
  currency: string;
  sales_history: string[];
  stars: number;
  reviews: number;
  tags: string[];
  perUnit?: boolean;
  unit?: "hour" | "day" | "week" | "month";
  plans?: PaymentPlan[];
  FAQs?: FAQ[];
}

export interface SalesType {
  buyerData: {
    name: string;
    website: string;
    avatar: string;
  };
  serviceData: {
    title: string;
    image: string;
    price: number;
    category: string;
    id: string;
  };
  owner_id: string;
  date: string;
  planDetails?: PaymentPlan;
}

export interface BuysType {
  serviceData: {
    title: string;
    image: string;
    price: number;
    category: string;
    id: string;
    partnerName: string;
  };
  user_id: string;
  date: string;
  planDetails?: PaymentPlan;
}

//onboarding types

export enum OnboardingStep {
  COMPANY = 1,
  CONTRACT = 2,
  CATEGORIES = 3,
}

export enum FormStep {
  SERVICE = "service",
  MEETING = "meetings",
  NETWORKING = "networking",
}

export interface FormData1 {
  name: string;
  logoUrl: string;
  description: string;
  website: string;
  categories: string[];
  agreedTerms: boolean;
}

export type ServiceFlag = {
  _id: string;
  serviceId: string;
  flaggedBy: string;
  reason: string;
  status: "pending" | "reviewed" | "resolved";
  createdAt: string;
  reviewedAt?: string;
  adminNote?: string;
};

export interface Review {
  _id: string;
  username: string;
  userLogo: string;
  userId: string;
  rating: number;
  comment: string;
  service_id: string;
  service_title: string;
  service_owner_id: string;
  createdAt: string;
  updatedAt: string;
}

export type FormErrors = Partial<Record<keyof FormData1, { message?: string }>>;
