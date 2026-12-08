const STATUS_COLORS = {
  booked: '#2563eb',
  'in-transit': '#f97316',
  'out-for-delivery': '#9333ea',
  delivered: '#16a34a',
  cancelled: '#6b7280',
};

export default function ParcelCard({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel,
}) {
  const badgeColor = STATUS_COLORS[status] || '#6b7280';

  return (
    <div className="parcel-card">
      <div className="parcel-header">
        <strong style={{ fontSize: '0.95rem' }}>{trackingId}</strong>
        <span className="status-pill" style={{ backgroundColor: badgeColor }}>
          {status}
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <span style={{ fontSize: '0.9rem', color: '#475569' }}>
          Service: <strong>{serviceType}</strong>
        </span>
        {serviceType === 'express' && <span className="express-tag">EXPRESS</span>}
      </div>

      <p style={{ fontSize: '0.9rem' }}>
        Destination: <strong>{destinationCity}</strong>
      </p>
      <p style={{ fontSize: '0.9rem' }}>
        Weight: <strong>{weightKg} kg</strong>
      </p>
      <p style={{ fontSize: '0.95rem' }}>
        Charge: <strong>₹{charge}</strong>
      </p>

      {status === 'booked' && (
        <div style={{ marginTop: '0.4rem' }}>
          <button
            type="button"
            className="btn-cancel"
            onClick={() => onCancel(trackingId)}
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}
