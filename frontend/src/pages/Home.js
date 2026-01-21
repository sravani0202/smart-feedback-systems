import FeedbackForm from '../components/FeedbackForm';
import SentimentChart from '../components/SentimentChart';

function Home() {
  return (
    <div className="container">
      <div className="grid">
        <div className="card">
          <h2>User Feedback</h2>
          <p>
            Please share your experience. Your feedback is analyzed in real time
            to improve service quality.
          </p>
          <FeedbackForm />
        </div>

        <div className="card">
          <h2>Sentiment Analysis Overview</h2>
          <SentimentChart />
        </div>
      </div>
    </div>
  );
}

export default Home;
