import emojiAPI from '../services/emojiAPI';

// Cache for emoji suggestions to reduce API calls
const emojiCache = new Map();

export async function suggestEmojis(habitName) {
  if (!habitName || habitName.trim() === '') {
    return []; // Return empty array for no input
  }

  const lowerName = habitName.toLowerCase().trim();

  // Check cache first
  if (emojiCache.has(lowerName)) {
    return emojiCache.get(lowerName);
  }

  // Fetch from API
  try {
    const suggestions = await emojiAPI.suggest(habitName);
    emojiCache.set(lowerName, suggestions);
    return suggestions;
  } catch (error) {
    console.error('Error suggesting emoji:', error);
    return [];
  }
}

export async function getPopularEmojis() {
  try {
    return await emojiAPI.getPopular(15);
  } catch (error) {
    console.error('Error getting popular emojis:', error);
    return ['💪', '📚', '🏃', '🧘', '💧', '🎯', '✍️', '🎵', '🎨', '🌱', '🏋️', '🚴', '🧠', '💤', '🍎'];
  }
}
