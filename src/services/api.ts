import dummyData from '../data/dummyData.json';

// Simulated delay for realistic UI feedback
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// ═══════════════════════════════════════════════════════════
// Mock API Implementation — Aligned with original signatures
// ═══════════════════════════════════════════════════════════

// User Authentication
export const userAPI = {
  register: async (data: any) => {
    await delay(800);
    return { data: { success: true, message: 'User registered successfully', token: 'mock-token' } };
  },

  login: async (data: any) => {
    await delay(800);
    if (data.email === 'admin@example.com' && data.password === 'admin') {
       return { data: { success: true, token: 'mock-token', user: dummyData.user } };
    }
    return { data: { success: true, token: 'mock-token', user: dummyData.user } };
  },

  forgotPassword: async (email: string) => {
    await delay(500);
    return { data: { success: true, message: 'Reset link sent' } };
  },

  resetPassword: async (token: string, password: string) => {
    await delay(500);
    return { data: { success: true, message: 'Password reset successful' } };
  },

  getProfile: async () => {
    await delay(300);
    return { data: { success: true, user: dummyData.user } };
  },
};

// Properties (CRUD — mock listings)
export const propertiesAPI = {
  getAll: async () => {
    await delay(400);
    const properties = dummyData.properties.map(p => ({ 
      ...p, 
      _id: p.id, 
      title: p.name, 
      availability: p.category.toLowerCase() === 'sale' ? 'buy' : p.category.toLowerCase(), 
      price: parseFloat(p.price.replace(/,/g, '')), 
      image: Array.isArray(p.image) ? p.image : [p.image || "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80"],
      phone: p.agent.phone
    }));
    console.log('Fetched properties:', properties.length);
    return { data: { success: true, property: properties } };
  },

  getById: async (id: string) => {
    await delay(300);
    const p = dummyData.properties.find(prop => prop.id === id) || dummyData.properties[0];
    const property = { 
      ...p, 
      _id: p.id, 
      title: p.name, 
      availability: p.category.toLowerCase() === 'sale' ? 'buy' : p.category.toLowerCase(), 
      price: parseFloat(p.price.replace(/,/g, '')), 
      image: Array.isArray(p.image) ? p.image : [p.image || "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80"],
      phone: p.agent.phone
    };
    return { data: { success: true, product: property } };
  },
};

// User-submitted property listings
export const userListingsAPI = {
  create: async (formData: FormData) => {
    await delay(1000);
    return { data: { success: true, message: 'Listing created successfully' } };
  },

  getMyListings: async () => {
    await delay(400);
    return { data: { success: true, properties: [dummyData.properties[0], dummyData.properties[2]] } };
  },

  update: async (id: string, formData: FormData) => {
    await delay(500);
    return { data: { success: true, message: 'Listing updated' } };
  },

  delete: async (id: string) => {
    await delay(500);
    return { data: { success: true, message: 'Listing deleted' } };
  },
};

// Appointments
export const appointmentsAPI = {
  schedule: async (data: any) => {
    await delay(800);
    return { data: { success: true, message: 'Appointment scheduled successfully' } };
  },

  getByUser: async () => {
    await delay(400);
    return { data: { success: true, appointments: dummyData.appointments } };
  },

  cancel: async (id: string, reason?: string) => {
    await delay(500);
    return { data: { success: true, message: 'Appointment cancelled' } };
  },
};

// AI-Powered Property Search
export const aiAPI = {
  search: async (data: any) => {
    await delay(1500);
    // Return all properties as "matches" for demonstration
    return { 
      data: { 
        success: true, 
        matches: dummyData.properties.map(p => ({
          ...p,
          aiScore: 95 - Math.random() * 10,
          aiInsights: "This property matches your lifestyle preferences perfectly. High appreciation potential in this US market sector."
        }))
      } 
    };
  },

  locationTrends: async (city: string) => {
    await delay(800);
    return { 
      data: { 
        success: true, 
        trends: {
          city: city || 'Miami, FL',
          appreciation: '12.5%',
          demand: 'High',
          avgPrice: '$850k',
          neighborhoods: [
            { name: 'Downtown', trend: 'Up' },
            { name: 'Suburbia', trend: 'Stable' }
          ]
        }
      } 
    };
  },
};

// Helpers to read/write user API keys in localStorage
export const apiKeyStorage = {
  getGithubKey:    ()    => localStorage.getItem('buildestate_github_key') || 'mock-github-key',
  getFirecrawlKey: ()    => localStorage.getItem('buildestate_firecrawl_key') || 'mock-firecrawl-key',
  setGithubKey:    (key: string) => {},
  setFirecrawlKey: (key: string) => {},
  hasKeys: () => true,
  clear: () => {},
};

// Contact Form
export const contactAPI = {
  submit: async (data: any) => {
    await delay(800);
    return { data: { success: true, message: 'Message sent successfully' } };
  },
};

export default { userAPI, propertiesAPI, userListingsAPI, appointmentsAPI, aiAPI, apiKeyStorage, contactAPI };


