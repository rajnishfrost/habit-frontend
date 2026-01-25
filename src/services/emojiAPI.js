import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4001/api';

const emojiAPI = {
  // Get emoji suggestions based on habit name
  suggest: async (habitName) => {
    try {
      const response = await axios.get(`${API_URL}/emojis/suggest`, {
        params: { q: habitName }
      });
      return response.data.data.suggestions || [];
    } catch (error) {
      console.error('Error fetching emoji suggestions:', error);
      return []; // Return empty array on error
    }
  },

  // Get popular emojis
  getPopular: async (limit = 15) => {
    try {
      const response = await axios.get(`${API_URL}/emojis/popular`, {
        params: { limit }
      });
      return response.data.data;
    } catch (error) {
      console.error('Error fetching popular emojis:', error);
      return ['💪', '📚', '🏃', '🧘', '💧', '🎯', '✍️', '🎵', '🎨', '🌱', '🏋️', '🚴', '🧠', '💤', '🍎'];
    }
  },

  // Get emojis by category
  getByCategory: async (category) => {
    try {
      const response = await axios.get(`${API_URL}/emojis/category/${category}`);
      return response.data.data;
    } catch (error) {
      console.error('Error fetching emojis by category:', error);
      return [];
    }
  }
};

export default emojiAPI;
