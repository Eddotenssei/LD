
import axios from "axios";

const BaseInstance = axios.create({
  baseURL: "http://192.168.1.5:3000",
  headers: {
    "Content-Type": "application/json",
  },
});

export default BaseInstance;
