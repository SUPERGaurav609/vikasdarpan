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

  // 1. Immediately trigger Serverless Email Dispatch (Always runs on live website)
  const emailPromise = fetch('/api/send-inquiry-email', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
    .then((r) => r.json())
    .catch((err) => {
      console.warn('Serverless email dispatch notice:', err);
      return null;
    });

  // 2. Also register in Backend Database
  const backendPromise = fetch(`${BASE_URL}/public/inquiries`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })
    .then((r) => (r.ok ? r.json() : null))
    .catch((err) => {
      console.warn('Backend database registration notice:', err);
      return null;
    });

  // Await responses with grace
  const [emailRes, backendRes] = await Promise.allSettled([emailPromise, backendPromise]);

  return {
    success: true,
    emailSent: emailRes.status === 'fulfilled' && emailRes.value?.success,
    dbSaved: backendRes.status === 'fulfilled' && !!backendRes.value,
  };
};
