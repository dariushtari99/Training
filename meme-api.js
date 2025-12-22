// Instant DB API wrapper for vanilla JavaScript
// This file handles all Instant DB operations for the meme creator app

const APP_ID = 'bb42478f-e531-4a11-81ff-0288ea56d2a8';
const BACKEND_URL = window.location.origin; // Use same origin for backend

// Initialize Instant DB connection
let db = null;
let instantDBReady = false;

// Initialize Instant DB
async function initInstantDB() {
  try {
    // Try to use Instant DB React SDK if available
    // For vanilla JS, we'll use a hybrid approach:
    // 1. Try to use Instant DB directly if React is available
    // 2. Fall back to backend API
    // 3. Use localStorage as final fallback
    
    console.log('Initializing Instant DB with App ID:', APP_ID);
    
    // Check if we can use Instant DB React SDK
    // Note: This requires React to be loaded, which we're not doing in vanilla JS
    // So we'll use the backend API approach
    
    instantDBReady = true;
    console.log('Instant DB ready (using backend API)');
    return true;
  } catch (error) {
    console.error('Failed to initialize Instant DB:', error);
    instantDBReady = false;
    return false;
  }
}

// Helper function to load scripts
function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

// Meme operations using Instant DB
const MemeAPI = {
  // Get all memes
  async getAllMemes() {
    try {
      // Try backend API first
      try {
        const response = await fetch(`${BACKEND_URL}/api/memes`);
        if (response.ok) {
          const data = await response.json();
          return data.memes || [];
        }
      } catch (apiError) {
        console.warn('Backend API not available, using localStorage:', apiError);
      }
      
      // Fallback to localStorage
      const localMemes = JSON.parse(localStorage.getItem('instantdb_memes') || '[]');
      return localMemes;
    } catch (error) {
      console.error('Error fetching memes:', error);
      return [];
    }
  },

  // Save a meme
  async saveMeme(memeData) {
    try {
      const meme = {
        imageUrl: memeData.imageUrl,
        textElements: memeData.textElements || [],
        canvasWidth: memeData.canvasWidth || 800,
        canvasHeight: memeData.canvasHeight || 600
      };

      // Try backend API first
      try {
        const response = await fetch(`${BACKEND_URL}/api/memes`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(meme)
        });
        
        if (response.ok) {
          const data = await response.json();
          console.log('Meme saved to backend:', data);
          return data.meme || data;
        }
      } catch (apiError) {
        console.warn('Backend API not available, using localStorage:', apiError);
      }

      // Fallback to localStorage
      const savedMeme = {
        id: `meme_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        ...meme,
        createdAt: Date.now(),
        updatedAt: Date.now()
      };
      
      const memes = await this.getAllMemes();
      memes.unshift(savedMeme);
      localStorage.setItem('instantdb_memes', JSON.stringify(memes));

      return savedMeme;
    } catch (error) {
      console.error('Error saving meme:', error);
      throw error;
    }
  },

  // Update a meme
  async updateMeme(id, updates) {
    try {
      const memes = await this.getAllMemes();
      const index = memes.findIndex(m => m.id === id);
      
      if (index === -1) {
        throw new Error('Meme not found');
      }

      memes[index] = {
        ...memes[index],
        ...updates,
        updatedAt: Date.now()
      };

      localStorage.setItem('instantdb_memes', JSON.stringify(memes));
      return memes[index];
    } catch (error) {
      console.error('Error updating meme:', error);
      throw error;
    }
  },

  // Delete a meme
  async deleteMeme(id) {
    try {
      const memes = await this.getAllMemes();
      const filtered = memes.filter(m => m.id !== id);
      localStorage.setItem('instantdb_memes', JSON.stringify(filtered));
      return true;
    } catch (error) {
      console.error('Error deleting meme:', error);
      throw error;
    }
  },

  // Get gallery images
  async getGalleryImages() {
    try {
      // Try backend API first
      try {
        const response = await fetch(`${BACKEND_URL}/api/gallery`);
        if (response.ok) {
          const data = await response.json();
          return data.galleryImages || [];
        }
      } catch (apiError) {
        console.warn('Backend API not available, using localStorage:', apiError);
      }
      
      // Fallback to localStorage
      const gallery = JSON.parse(localStorage.getItem('instantdb_gallery') || '[]');
      return gallery;
    } catch (error) {
      console.error('Error fetching gallery:', error);
      return [];
    }
  },

  // Add gallery image
  async addGalleryImage(name, url) {
    try {
      const gallery = await this.getGalleryImages();
      const image = {
        id: `gallery_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        name,
        url,
        createdAt: Date.now()
      };
      gallery.push(image);
      localStorage.setItem('instantdb_gallery', JSON.stringify(gallery));
      return image;
    } catch (error) {
      console.error('Error adding gallery image:', error);
      throw error;
    }
  }
};

// Initialize on load
if (typeof window !== 'undefined') {
  window.addEventListener('DOMContentLoaded', () => {
    initInstantDB();
  });
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { MemeAPI, initInstantDB };
}

