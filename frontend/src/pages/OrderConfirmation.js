/*import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export default function OrderConfirmation() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [err, setErr] = useState('');
  const BASE_URL =
    process.env.REACT_APP_API_BASE ||
    process.env.REACT_APP_BASE_URL ||
    'http://localhost:8080';

  useEffect(() => {
    (async () => {
      try {
        // expects GET /orders/{id} on backend
        const res = await fetch(`${BASE_URL}/orders/${orderId}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setOrder(data);
      } catch (e) {
        setErr(`Unable to load order: ${e.message}`);
      }
    })();
  }, [orderId, BASE_URL]);

  if (err) return <div style={{maxWidth:720, margin:'2rem auto'}}>{err}</div>;
  if (!order) return <div style={{maxWidth:720, margin:'2rem auto'}}>Loading your ticket…</div>;

  const seats = (order.seats || order.order_seat || []).join?.(', ');

  return (
    <div style={{ maxWidth: 720, margin: '2rem auto' }}>
      <h1>Booking Confirmed</h1>
      <p><b>Order ID:</b> {order.order_id ?? order.id}</p>
      <p><b>Movie:</b> {order.movie_title}</p>
      <p><b>Session:</b> {order.order_date} • {order.movie_language}</p>
      <p><b>Runtime:</b> {order.movie_runtime}</p>
      <p><b>Seats:</b> {seats || 'N/A'}</p>
      <p><b>Price:</b> {order.movie_price}</p>
    </div>
  );
}*/
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export default function OrderConfirmation() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [err, setErr] = useState('');
  const BASE_URL =
    process.env.REACT_APP_BASE_URL ||
    process.env.REACT_APP_API_BASE ||
    'http://localhost:8080/api/v1';

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${BASE_URL}/orders/${orderId}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setOrder(data);
      } catch (e) {
        setErr(e.message || String(e));
      }
    })();
  }, [orderId, BASE_URL]);

  if (err) return <div style={{maxWidth:720, margin:'2rem auto'}}>Error: {err}</div>;
  if (!order) return <div style={{maxWidth:720, margin:'2rem auto'}}>Loading your ticket…</div>;

  // Map to your actual camelCase fields from the backend
  const id        = order.orderId;
  const title     = order.movieTitle;
  const session   = order.orderDate;
  const language  = order.movieLanguage;
  const runtime   = order.movieRuntime;
  const price     = order.moviePrice;
  const seatsArr  = order.seat || [];     // backend uses "seat" (array), not "seats"
  const seats     = seatsArr.join(', ');

  return (
    <div style={{ maxWidth: 720, margin: '2rem auto' }}>
      <h1>Booking Confirmed</h1>
      <p><b>Order ID:</b> {id}</p>
      <p><b>Movie:</b> {title}</p>
      <p><b>Session:</b> {session} • {language}</p>
      <p><b>Runtime:</b> {runtime}</p>
      <p><b>Seats:</b> {seats || 'N/A'}</p>
      <p><b>Price:</b> {price}</p>
    </div>
  );
}

