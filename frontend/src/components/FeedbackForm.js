import { useState } from "react";
import axios from "axios";

function FeedbackForm() {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const submitFeedback = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:5000/api/feedback", {
      message
    });

    setMessage("");
    setStatus("Feedback submitted successfully!");
  };

  return (
    <form onSubmit={submitFeedback}>
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        required
      />
      <button type="submit">Submit</button>
      <p>{status}</p>
    </form>
  );
}

export default FeedbackForm;
