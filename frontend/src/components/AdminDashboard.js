function Admin() {
  return (
    <div className="container">
      <h2>Admin Dashboard</h2>
      <p>Overview of all submitted feedback</p>

      <div className="grid">
        <div className="card">
          <h3>Total Feedback</h3>
          <h1>120</h1>
        </div>
        <div className="card">
          <h3>Positive</h3>
          <h1>80</h1>
        </div>
        <div className="card">
          <h3>Negative</h3>
          <h1>40</h1>
        </div>
      </div>

      <div className="card">
        <h3>Recent Feedback</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Message</th>
              <th>Sentiment</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Great service!</td>
              <td>Positive</td>
              <td>12-Jan-2026</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
