export const api = {
  predictor: async (data: any) => {
    const res = await fetch("http://localhost:8000/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        skills: data.skills,
        interests: data.interests,
        cgpa: parseFloat(data.cgpa),
        goals: data.goals,
      }),
    });

    if (!res.ok) {
      throw new Error("API Error");
    }

    return res.json();
  },
};