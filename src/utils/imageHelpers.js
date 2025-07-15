// Simple placeholder image service
// This would typically be replaced with actual Airtel images

export const getPlaceholderImage = (width, height, text = 'Airtel') => {
  // Return a placeholder image URL
  return `https://via.placeholder.com/${width}x${height}/E31E24/FFFFFF?text=${encodeURIComponent(text)}`;
};

// Airtel logo placeholder
export const getAirtelLogo = () => {
  return getPlaceholderImage(120, 40, 'Airtel');
};

// Hero image placeholder
export const getHeroImage = () => {
  return getPlaceholderImage(600, 400, 'Happy+Family');
};

// Service icons - these would be actual Airtel service icons
export const getServiceIcon = (service) => {
  return getPlaceholderImage(80, 80, service);
};
