// src/services/firestore-templates.ts
import { db } from '@/lib/firebase';
import { collection, doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc, query, orderBy, increment } from 'firebase/firestore';

export interface UserTemplate {
  id: string;
  userId: string;
  name: string;
  description?: string;
  baseTemplateId: string;
  customizations: {
    colors: {
      primary: string;
      secondary: string;
      accent: string;
      background: string;
      text: string;
    };
    fonts: {
      heading: string;
      body: string;
    };
    layout: 'single' | 'two-column' | 'creative';
    sections: {
      showLogo: boolean;
      showCompanyDetails: boolean;
      showClientDetails: boolean;
      itemsLayout: 'table' | 'list' | 'cards';
    };
  };
  isFavorite: boolean;
  usageCount: number;
  lastUsed: Date;
  createdAt: Date;
}

// Get all user templates
export const getUserTemplates = async (userId: string): Promise<UserTemplate[]> => {
  try {
    const templatesRef = collection(db, 'users', userId, 'templates');
    const q = query(templatesRef, orderBy('lastUsed', 'desc'));
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      lastUsed: doc.data().lastUsed?.toDate(),
      createdAt: doc.data().createdAt?.toDate(),
    })) as UserTemplate[];
  } catch (error) {
    console.error('Error getting user templates:', error);
    return [];
  }
};

// Save a new template
export const saveUserTemplate = async (
  userId: string, 
  templateData: Partial<UserTemplate>
): Promise<UserTemplate> => {
  try {
    const templateRef = doc(collection(db, 'users', userId, 'templates'));
    
    const template: UserTemplate = {
      id: templateRef.id,
      userId,
      name: templateData.name || 'New Template',
      description: templateData.description,
      baseTemplateId: templateData.baseTemplateId || 'minimal',
      customizations: templateData.customizations || {
        colors: {
          primary: '#6366F1',
          secondary: '#8B5CF6',
          accent: '#10B981',
          background: '#FFFFFF',
          text: '#1F2937'
        },
        fonts: { heading: 'Inter', body: 'Inter' },
        layout: 'single',
        sections: {
          showLogo: true,
          showCompanyDetails: true,
          showClientDetails: true,
          itemsLayout: 'table'
        }
      },
      isFavorite: templateData.isFavorite || false,
      usageCount: 0,
      lastUsed: new Date(),
      createdAt: new Date(),
    };
    
    await setDoc(templateRef, template);
    return template;
  } catch (error) {
    console.error('Error saving template:', error);
    throw error;
  }
};

// Update template usage count
export const updateTemplateUsage = async (userId: string, templateId: string) => {
  try {
    const templateRef = doc(db, 'users', userId, 'templates', templateId);
    await updateDoc(templateRef, {
      usageCount: increment(1),
      lastUsed: new Date()
    });
  } catch (error) {
    console.error('Error updating template usage:', error);
  }
};

// Delete a template
export const deleteUserTemplate = async (userId: string, templateId: string) => {
  try {
    const templateRef = doc(db, 'users', userId, 'templates', templateId);
    await deleteDoc(templateRef);
  } catch (error) {
    console.error('Error deleting template:', error);
    throw error;
  }
};

// Toggle favorite status
export const toggleTemplateFavorite = async (
  userId: string, 
  templateId: string, 
  isFavorite: boolean
) => {
  try {
    const templateRef = doc(db, 'users', userId, 'templates', templateId);
    await updateDoc(templateRef, { isFavorite });
  } catch (error) {
    console.error('Error toggling favorite:', error);
    throw error;
  }
};

// Save template suggestion history for AI improvement
export const saveTemplateSuggestion = async (
  userId: string, 
  suggestion: {
    offerId?: string;
    selectedTemplateId: string;
    suggestedTemplates: string[];
    reasoning: string;
  }
) => {
  try {
    const historyRef = collection(db, 'users', userId, 'templateHistory');
    await setDoc(doc(historyRef), {
      ...suggestion,
      timestamp: new Date()
    });
  } catch (error) {
    console.error('Error saving suggestion:', error);
  }
};

// Get template analytics (for future ML improvements)
export const getTemplateAnalytics = async (userId: string) => {
  try {
    const templatesRef = collection(db, 'users', userId, 'templates');
    const snapshot = await getDocs(templatesRef);
    
    return {
      totalTemplates: snapshot.size,
      mostUsed: snapshot.docs
        .map(doc => ({ id: doc.id, ...doc.data() }))
        .sort((a: any, b: any) => b.usageCount - a.usageCount)[0],
      favorites: snapshot.docs
        .filter(doc => doc.data().isFavorite)
        .map(doc => ({ id: doc.id, ...doc.data() }))
    };
  } catch (error) {
    console.error('Error getting analytics:', error);
    return null;
  }
};