import axios from "axios";

// ✅ Create axios instance
const API = axios.create({
  baseURL: "http://127.0.0.1:8000", // backend URL
});

const toArray = (value: any) => (Array.isArray(value) ? value : []);

const normalizeOpportunities = (payload: any) => {
  const source = payload?.data ?? payload ?? {};
  const sourceList = Array.isArray(source) ? source : [];

  return {
    abroad: toArray(
      sourceList.length ? sourceList :
      source.abroad ??
        source.studyAbroad ??
        source.study_abroad ??
        source.international ??
        source.overseas,
    ),
    india: toArray(
      source.india ??
        source.studyIndia ??
        source.study_india ??
        source.domestic,
    ),
  };
};

// ✅ API methods
export const api = {
  // 🔮 Career Predictor
  predictor: async (data: any) => {
    try {
      const response = await API.post("/predict", {
        cgpa: parseFloat(data.cgpa),
        gre: 310,        // you can make dynamic later
        toefl: 100,
        research: 1,
        budget: 2000000,
        country: "USA",
      });
      return response.data;
    } catch (error) {
      console.error("Predictor API Error:", error);
      throw error;
    }
  },

  // 🎓 Opportunities (Universities)
  getOpportunities: async () => {
    try {
      const response = await API.get("/opportunities");
      return normalizeOpportunities(response.data);
    } catch (error) {
      console.error("Opportunities API Error:", error);
      throw error;
    }
  },

  // 📊 Dashboard details
  getDashboard: async () => {
    try {
      const response = await API.get("/dashboard");
      return response.data;
    } catch (error) {
      console.error("Dashboard API Error:", error);
      throw error;
    }
  },

  // 💰 Loan Recommendation
  getLoans: async (budget: number) => {
    try {
      const response = await API.post("/loan-recommendation", {
        budget,
      });
      return response.data;
    } catch (error) {
      console.error("Loan API Error:", error);
      throw error;
    }
  },
};