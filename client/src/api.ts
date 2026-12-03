import axios from "axios";
import type {
  AttemptPayload,
  AttemptRecord,
  FacilitatorResponse,
} from "./types";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  timeout: 15000,
});

export async function submitAttempt(
  payload: AttemptPayload
): Promise<AttemptRecord> {
  const { data } = await api.post<AttemptRecord>("/attempts", payload);
  return data;
}

export async function fetchAttempts(): Promise<FacilitatorResponse> {
  const { data } = await api.get<FacilitatorResponse>("/attempts");
  return data;
}
