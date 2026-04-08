import { Navigate } from "react-router-dom";
import { useAuthContext } from "../Context/AuthContext";

const PrivateRoute = ({ children }: { children: any}) => {
  const { user } = useAuthContext();

  return user ? children : <Navigate to="/login" />;
};

export default PrivateRoute;