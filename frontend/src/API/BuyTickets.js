/*async function BuyTickets(BASE_URL, formData) {
  try {
    const response = await fetch(`${BASE_URL}/order`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      console.log('Order successful');
      return true;
    } else {
      console.error('Order failed');
      return false;
    }
  } catch (error) {
    console.error('Error occurred while ordering:', error);
    return false;
  }
}

export default BuyTickets;*/



// frontend/src/API/BuyTickets.js
async function BuyTickets(BASE_URL, formData) {
  try {
    const res = await fetch(`${BASE_URL}/order`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      // IMPORTANT: return the saved order JSON from backend
      const data = await res.json(); // e.g. { order_id: 123, ... }
      return { ok: true, data };
    }

    const errText = await res.text().catch(() => '');
    return { ok: false, error: errText || `HTTP ${res.status}` };
  } catch (error) {
    return { ok: false, error: error.message };
  }
}

export default BuyTickets;


