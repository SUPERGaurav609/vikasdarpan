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

  const response = await fetch(`${BASE_URL}/public/inquiries`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Inquiry submission failed with status ${response.status}`);
  }

  void fetch('/api/send-inquiry-email', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    keepalive: true,
  })
    .then(async (emailResponse) => {
      const emailResult = await emailResponse.json();
      if (!emailResponse.ok || !emailResult.success) {
        throw new Error(emailResult.message || `Email dispatch failed with status ${emailResponse.status}`);
      }
    })
    .catch((error) => {
      console.warn('Inquiry email dispatch failed:', error);
    });

  return {
    success: true,
    dbSaved: true,
  };
};
