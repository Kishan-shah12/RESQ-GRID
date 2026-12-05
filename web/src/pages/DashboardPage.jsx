import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../App";
import AdminDashboard from "./AdminDashboard";
import VolunteerDashboard from "./VolunteerDashboard";
import VictimDashboard from "./VictimDashboard";

export default function DashboardPage() {
  const { user, profile } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/auth?mode=login");
    } else if (!profile) {
      navigate("/setup");
    }
  }, [user, profile]);

  if (!user || !profile) {
    return null;
  }

  if (profile.role === "ADMIN") {
    return <AdminDashboard profile={profile} />;
  }

  if (profile.role === "VICTIM") {
    return <VictimDashboard profile={profile} />;
  }

  return <VolunteerDashboard profile={profile} />;
}
