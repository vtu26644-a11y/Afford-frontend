notificationApi.js
import axios from "axios";
import { logEvent } from "../utils/logger";

const API_URL =
  "http://4.224.186.213/evaluation-service/notifications";

export const getNotifications = async () => {
  try {
    logEvent("FETCH_NOTIFICATIONS");

    const response = await axios.get(API_URL);

    return response.data.notifications || [];
  } catch (error) {
    logEvent("API_ERROR", { message: error.message });
    return [];
  }
};