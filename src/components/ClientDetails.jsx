function ClientDetails({
  clientName,
  setClientName,
  clientAddress,
  setClientAddress,
}) {
  return (
    <section className="client-details">

      <h2 className="section-title">Client Information</h2>

      <div className="input-group">
        <label>Client Name</label>

        <input
          type="text"
          placeholder="Enter client name"
          value={clientName}
          onChange={(e) => setClientName(e.target.value)}
        />
      </div>

      <div className="input-group">
        <label>Client Address</label>

        <textarea
          rows="4"
          placeholder="Enter client address"
          value={clientAddress}
          onChange={(e) => setClientAddress(e.target.value)}
        />
      </div>

    </section>
  );
}

export default ClientDetails;