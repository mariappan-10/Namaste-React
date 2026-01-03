import { createContext } from "react";

const UserContext = createContext({
  user: {
    name: "Guest",
  },
});
export default UserContext;
