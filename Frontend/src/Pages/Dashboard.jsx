import { Activity, TrendingUp } from "lucide-react";
import DashboardData from "../../Components/DashboardData";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
        {/* Header Section */}
        <div className="mb-6 sm:mb-8 lg:mb-10">
          <div className="flex flex-col gap-3 sm:gap-4">
            {/* Title with Icon */}
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                <TrendingUp className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Dashboard
                </h1>
                <p className="text-sm sm:text-base text-gray-600 mt-1">
                  Welcome back! Here's what's happening
                </p>
              </div>
            </div>

            {/* Recent Activity Badge */}
            <div className="flex items-center gap-2 sm:gap-3 mt-2">
              <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl shadow-sm border border-gray-200">
                <Activity className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                <span className="text-sm sm:text-base font-semibold text-gray-800">
                  Recent Activity
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Data Content */}
        <div className="space-y-4 sm:space-y-6">
          <DashboardData />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
