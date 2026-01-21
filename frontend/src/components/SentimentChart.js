import { useEffect, useState } from "react";
import axios from "axios";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function SentimentChart() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/feedback/summary")
      .then(res => {
        setData({
          labels: ["Positive", "Negative", "Neutral"],
          datasets: [
            {
              data: [
                res.data.positive,
                res.data.negative,
                res.data.neutral
              ],
              backgroundColor: ["#4CAF50", "#F44336", "#FFC107"]
            }
          ]
        });
      });
  }, []);

  if (!data) return null;

  return <Pie data={data} />;
}

export default SentimentChart;
