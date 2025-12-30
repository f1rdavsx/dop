import axios from "axios";

const api1 = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com/posts",
});

export default api1;
