import { QueryClient } from "@tanstack/react-query";

const queryClient = new QueryClient();

import axios from "axios";
const axiosInstance = axios.create({
  baseURL: 'https://openlibrary.org',
  withCredentials: false,
});

export {queryClient, axiosInstance};