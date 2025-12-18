import AppRoutes from "./routes/AppRoutes";
import BackButton from "./components/BackButton/BackButton";
import { useLocation } from "react-router-dom";

function AppContent() {
  const location = useLocation();
  const showBackButton = location.pathname !== "/";
  
  return (
    <>
      {showBackButton && <BackButton />}
      <AppRoutes />
    </>
  )
}
export default AppContent;