import { useEffect, useState } from "react";
import axios from "axios";

function Admin() {
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/feedback/all")
      .then(res => setFeedbacks(res.data));
  }, []);

  return (
    <div className="container">
      <h2>Admin Dashboard</h2>
      <p>All submitted feedback</p>

      <table width="100%">
        <thead>
          <tr>
            <th align="left">Message</th>
            <th align="left">Sentiment</th>
            <th align="left">Date</th>
          </tr>
        </thead>
        <tbody>
          {feedbacks.map(f => (
            <tr key={f._id}>
              <td>{f.message}</td>
              <td>{f.sentiment}</td>
              <td>{new Date(f.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Admin;
