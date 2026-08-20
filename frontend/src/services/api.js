import axios from "axios";

const API_URL = "http://127.0.0.1:8000";

export const getSummary = async () => {
  const response = await axios.get(`${API_URL}/data/summary`);
  return response.data;
};

export const getAnalysis = async () => {
  const response = await axios.get(`${API_URL}/data/analysis`);
  return response.data;
};

export const getMonthlyRevenue = async () => {
  const response = await axios.get(
    `${API_URL}/data/monthly-revenue`
  );
  return response.data;
};

export const getProductRevenue = async () => {
  const response = await axios.get(
    `${API_URL}/data/product-revenue`
  );
  return response.data;
};

export const getRegionRevenue = async () => {
  const response = await axios.get(
    `${API_URL}/data/region-revenue`
  );
  return response.data;
};

export const getReport = async () => {
  const response = await axios.get(
    `${API_URL}/data/report`
  );
  return response.data;
};

// AI Analyst
export const askAI = async (question) => {
  const response = await axios.post(
    `${API_URL}/data/ask`,
    {
      question: question,
    }
  );

  return response.data;
};