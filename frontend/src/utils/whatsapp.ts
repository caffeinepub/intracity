export function generateWhatsAppLink(context?: string): string {
  const phoneNumber = '919876543210'; // Replace with actual WhatsApp business number
  
  let message = 'Hi! I would like to book a bus ticket for Mumbai-Pune route.';
  
  if (context) {
    message = `Hi! I'm interested in booking a ${context} bus for Mumbai-Pune route. Please share availability and pricing.`;
  }
  
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
}
