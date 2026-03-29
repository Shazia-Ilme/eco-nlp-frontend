import API from "./api";

// POST → /classify/
export async function classifyText(text: string, lang: string = "en") {
  const response = await API.post("/classify/", { text, lang });
  return response.data;
}

// POST → /farming/
export async function getFarmingAdvice(text: string, lang: string = "en") {
  const response = await API.post("/farming/", { text, lang });
  return response.data;
}