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

  // 1. Submit directly to backend API (Backend will automatically save to DB & dispatch email notification)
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

  // 2. Client-side serverless fallback (if backend API is unreachable)
  try {
    fetch('/api/send-inquiry-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }).catch(() => {});
  } catch (_) {}

  return { success: true };
};
