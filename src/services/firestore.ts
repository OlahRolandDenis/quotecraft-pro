// src/services/firestore.ts
import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  deleteDoc,
  updateDoc,
  Timestamp,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '@/lib/firebase';

export interface CompanyProfile {
  userId: string;
  companyName: string;
  cui?: string;
  registrationNumber?: string;
  address?: string;
  bankAccount?: string;
  bankName?: string;
  currency: string;
  vatRate: string;
  logoUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OfferItem {
  id: string;
  description: string;
  quantity: number;
  unit: string;
  unitPrice: number;
}

export interface Offer {
  id: string;
  userId: string;
  offerNumber: string;
  offerTitle: string;
  validUntil: string;
  currency: string;
  clientName: string;
  clientCompany?: string;
  clientEmail: string;
  clientAddress?: string;
  items: OfferItem[];
  subtotal: number;
  discount: number;
  discountType: 'percent' | 'fixed';
  discountValue: number;
  vat: number;
  vatRate: number;
  total: number;
  notes?: string;
  status: 'draft' | 'sent' | 'accepted' | 'rejected';
  pdfUrl?: string;
  createdAt: string;
  updatedAt: string;
  templateId?: string;            // ID-ul șablonului folosit
  template?: any;                  // Datele complete ale șablonului (dacă e salvat)
  templateColors?: Array<{ name: string; value: string }>; // Culorile personalizate
}

// ===================== USER PLAN FUNCTIONS =====================

export interface UserPlan {
  userId: string;
  plan: 'free' | 'pro' | 'business';
  subscriptionStatus: 'active' | 'inactive' | 'canceled';
  offersUsed: number;
  offersLimit: number;
  features: {
    unlimitedOffers: boolean;
    premiumTemplates: boolean;
    removeWatermark: boolean;
    saveClients: boolean;
    customColors: boolean;
    duplicateOffers: boolean;
    multiUser: boolean;
    advancedReports: boolean;
    prioritySupport: boolean;
    apiAccess: boolean;
  };
  currentPeriodEnd?: string;
  createdAt: string;
  updatedAt: string;
}

export async function getUserPlan(userId: string): Promise<UserPlan> {
  const userRef = doc(db, 'users', userId);
  const userSnap = await getDoc(userRef);
  
  if (userSnap.exists()) {
    const userData = userSnap.data();
    
    // Configurații pentru fiecare plan
    const planConfigs = {
      free: {
        offersLimit: 3,
        features: {
          unlimitedOffers: false,
          premiumTemplates: false,
          removeWatermark: false,
          saveClients: false,
          customColors: false,
          duplicateOffers: false,
          multiUser: false,
          advancedReports: false,
          prioritySupport: false,
          apiAccess: false,
        }
      },
      pro: {
        offersLimit: 999999, // practic nelimitat
        features: {
          unlimitedOffers: true,
          premiumTemplates: true,
          removeWatermark: true,
          saveClients: true,
          customColors: true,
          duplicateOffers: true,
          multiUser: false,
          advancedReports: false,
          prioritySupport: false,
          apiAccess: false,
        }
      },
      business: {
        offersLimit: 999999,
        features: {
          unlimitedOffers: true,
          premiumTemplates: true,
          removeWatermark: true,
          saveClients: true,
          customColors: true,
          duplicateOffers: true,
          multiUser: true,
          advancedReports: true,
          prioritySupport: true,
          apiAccess: true,
        }
      }
    };
    
    const plan = userData.plan || 'free';
    const config = planConfigs[plan];
    
    return {
      userId,
      plan,
      subscriptionStatus: userData.subscriptionStatus || 'active',
      offersUsed: userData.offersUsed || 0,
      offersLimit: config.offersLimit,
      features: config.features,
      currentPeriodEnd: userData.currentPeriodEnd,
      createdAt: userData.createdAt,
      updatedAt: userData.updatedAt || userData.createdAt,
    };
  }
  
  // Return default free plan if user doesn't exist
  return {
    userId,
    plan: 'free',
    subscriptionStatus: 'active',
    offersUsed: 0,
    offersLimit: 3,
    features: {
      unlimitedOffers: false,
      premiumTemplates: false,
      removeWatermark: false,
      saveClients: false,
      customColors: false,
      duplicateOffers: false,
      multiUser: false,
      advancedReports: false,
      prioritySupport: false,
      apiAccess: false,
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export async function incrementOffersUsed(userId: string): Promise<void> {
  const userRef = doc(db, 'users', userId);
  const userSnap = await getDoc(userRef);
  
  if (userSnap.exists()) {
    const currentOffers = userSnap.data().offersUsed || 0;
    await updateDoc(userRef, {
      offersUsed: currentOffers + 1,
      updatedAt: new Date().toISOString(),
    });
  }
}

export async function updateUserPlan(userId: string, plan: 'free' | 'pro' | 'business', periodEnd?: string): Promise<void> {
  const userRef = doc(db, 'users', userId);
  await updateDoc(userRef, {
    plan,
    currentPeriodEnd: periodEnd,
    updatedAt: new Date().toISOString(),
  });
}

// Adaugă în src/services/firestore.ts

export async function getUserProfile(userId: string): Promise<{ hasCompletedOnboarding: boolean } | null> {
  try {
    const userRef = doc(db, 'users', userId);
    const userSnap = await getDoc(userRef);
    
    if (userSnap.exists()) {
      return {
        hasCompletedOnboarding: userSnap.data().hasCompletedOnboarding || false
      };
    }
    return null;
  } catch (error) {
    console.error('Error getting user profile:', error);
    return null;
  }
}

// ===================== COMPANY PROFILE FUNCTIONS =====================

export async function saveCompanyProfile(userId: string, profile: Omit<CompanyProfile, 'userId' | 'createdAt' | 'updatedAt'>) {
  const companyRef = doc(db, 'companies', userId);
  const now = new Date().toISOString();
  
  const companyData: CompanyProfile = {
    ...profile,
    userId,
    createdAt: now,
    updatedAt: now,
  };
  
  await setDoc(companyRef, companyData);
  return companyData;
}

export async function getCompanyProfile(userId: string): Promise<CompanyProfile | null> {
  const companyRef = doc(db, 'companies', userId);
  const companySnap = await getDoc(companyRef);
  
  if (companySnap.exists()) {
    return companySnap.data() as CompanyProfile;
  }
  return null;
}

export async function updateCompanyProfile(userId: string, updates: Partial<CompanyProfile>) {
  const companyRef = doc(db, 'companies', userId);
  await updateDoc(companyRef, {
    ...updates,
    updatedAt: new Date().toISOString(),
  });
}

// ===================== LOGO UPLOAD FUNCTION =====================

export async function uploadLogo(userId: string, file: File): Promise<string> {
  const logoRef = ref(storage, `logos/${userId}/${file.name}`);
  await uploadBytes(logoRef, file);
  const downloadURL = await getDownloadURL(logoRef);
  return downloadURL;
}

// ===================== OFFER FUNCTIONS =====================

export async function createOffer(userId: string, offer: Omit<Offer, 'id' | 'userId' | 'createdAt' | 'updatedAt'>): Promise<Offer> {
  const offersRef = collection(db, 'offers');
  const offerDoc = doc(offersRef);
  const now = new Date().toISOString();
  
  const offerData: Offer = {
    ...offer,
    id: offerDoc.id,
    userId,
    createdAt: now,
    updatedAt: now,
  };
  
  await setDoc(offerDoc, offerData);
  return offerData;
}

export async function getOffer(offerId: string): Promise<Offer | null> {
  const offerRef = doc(db, 'offers', offerId);
  const offerSnap = await getDoc(offerRef);
  
  if (offerSnap.exists()) {
    return { id: offerSnap.id, ...offerSnap.data() } as Offer;
  }
  return null;
}

export async function getUserOffers(userId: string): Promise<Offer[]> {
  const offersRef = collection(db, 'offers');
  const q = query(
    offersRef,
    where('userId', '==', userId),
    orderBy('createdAt', 'desc')
  );
  
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Offer));
}

export async function getRecentOffers(userId: string, count: number = 5): Promise<Offer[]> {
  const offersRef = collection(db, 'offers');
  const q = query(
    offersRef,
    where('userId', '==', userId),
    orderBy('createdAt', 'desc'),
    limit(count)
  );
  
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Offer));
}

export async function updateOffer(offerId: string, updates: Partial<Offer>) {
  const offerRef = doc(db, 'offers', offerId);
  await updateDoc(offerRef, {
    ...updates,
    updatedAt: new Date().toISOString(),
  });
}

export async function deleteOffer(offerId: string) {
  const offerRef = doc(db, 'offers', offerId);
  await deleteDoc(offerRef);
}

// ===================== DASHBOARD STATS =====================

export async function getDashboardStats(userId: string) {
  const offers = await getUserOffers(userId);
  
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  
  const offersThisMonth = offers.filter(offer => {
    const offerDate = new Date(offer.createdAt);
    return offerDate.getMonth() === currentMonth && offerDate.getFullYear() === currentYear;
  });
  
  const totalValue = offersThisMonth.reduce((sum, offer) => sum + offer.total, 0);
  
  const uniqueClients = new Set(offersThisMonth.map(offer => offer.clientEmail)).size;
  
  return {
    offersThisMonth: offersThisMonth.length,
    totalValue,
    activeClients: uniqueClients,
    recentOffers: offers.slice(0, 5),
  };
}
export * from './firestore-templates';