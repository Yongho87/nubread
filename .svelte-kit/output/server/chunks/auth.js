import { w as writable } from "./index.js";
const user = writable(null);
const isAuthenticated = writable(false);
export {
  isAuthenticated as i,
  user as u
};
