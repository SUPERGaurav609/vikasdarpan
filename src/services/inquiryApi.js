const BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'https://election.digicoders.in').replace(/\/+$/, '');

export const submitWebsiteInquiry = async (formData) => {
  const payload = {
    name: formData.name,
    phone: formData.phone,
    email: formData.email || '',
    role: formData.role || '',
    city: formData.city || formData.constituency || '',
    constituency: formData.constituency || formData.city || '',
    state: formData.state || 'उत्तर प्रदेश',
    message: formData.message || '',
    source: formData.source || 'website',
  };

  // 1. Send Email Notification via serverless endpoint (SMTP to mail@vikasdarpan.com)
  try {
    fetch('/api/send-inquiry-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }).catch((err) => console.warn('Serverless email trigger note:', err));
  } catch (e) {
    console.warn('Email dispatch error:', e);
  }

  // 2. Also register in backend database (if endpoint available)
  try {
    const res = await fetch(`${BASE_URL}/public/inquiries`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      const data = await res.json();
      return data;
    }
  } catch (error) {
    console.error('Failed to submit website inquiry to backend API:', error);
  }

  return { success: true };
};
