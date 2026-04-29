import {
  ArrowUpTrayIcon,
  DocumentTextIcon,
  EyeIcon,
  MegaphoneIcon,
  PencilIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useLocation, useNavigate } from "react-router-dom";
import api, {
  deleteAnnouncement,
  deleteAssignment,
  patchData,
  updateData,
} from "../Server/Axios/api";

const Draft = () => {
  const queryClient = useQueryClient();
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from ?? "";

  const fetchData = async () => {
    if (from === "/app/courses/assignments") {
      const res = await api.get("/assignments");
      return res.data.filter((item) => !item.publish);
    } else if (from === "/app/courses/announcements") {
      const res = await api.get("/announcements");
      return res.data.filter((item) => !item.publish);
    }
  };

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["drafts", from],
    queryFn: fetchData,
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => {
      return from === "/app/courses/assignments"
        ? deleteAssignment(id)
        : deleteAnnouncement(id);
    },
    onSuccess: () => {
      alert("Data deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["drafts", from] });
    },
    onError: (err) => {
      console.error("Delete failed:", err);
      alert("Failed to delete item");
    },
  });

  const handleEditData = useMutation({
    mutationFn: from === `/app/courses/assignments` ? updateData : patchData,
    onSuccess: () => {
      alert("Item published successfully!");
      queryClient.invalidateQueries({ queryKey: ["drafts", from] });
    },
    onError: (error) => {
      alert("Failed to publish item");
      console.error(error);
    },
  });

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      deleteMutation.mutate(id);
    }
  };

  const handleUpdate = (item) => {
    if (window.confirm("Are you sure you want to publish this item?")) {
      const updatedItem = { ...item, publish: true };
      handleEditData.mutate({ id: item.id, data: updatedItem });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading drafts...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md w-full text-center">
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <TrashIcon className="w-6 h-6 text-red-600" />
          </div>
          <h3 className="text-lg font-semibold text-red-800 mb-2">
            Error Loading Drafts
          </h3>
          <p className="text-red-600">
            {error?.message ?? "Error fetching data"}
          </p>
        </div>
      </div>
    );
  }

  const isAssignment = from === "/app/courses/assignments";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                {isAssignment ? (
                  <DocumentTextIcon className="text-gray-600 w-6 h-6 sm:w-7 sm:h-7" />
                ) : (
                  <MegaphoneIcon className="text-gray-600 w-6 h-6 sm:w-7 sm:h-7" />
                )}
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
                  Draft {isAssignment ? "Assignments" : "Announcements"}
                </h1>
                <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                  {data?.length || 0} {data?.length === 1 ? "draft" : "drafts"}{" "}
                  found
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-10">
        {data && data.length > 0 ? (
          <div className="space-y-3 sm:space-y-4">
            {data.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300 overflow-hidden"
              >
                <div className="p-4 sm:p-5 md:p-6">
                  {/* Main Content */}
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    {/* Left Section - Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="flex-shrink-0 mt-0.5">
                          {isAssignment ? (
                            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                              <DocumentTextIcon className="w-5 h-5 text-blue-600" />
                            </div>
                          ) : (
                            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                              <MegaphoneIcon className="w-5 h-5 text-purple-600" />
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-1 truncate">
                            {item.name}
                          </h3>
                          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-600">
                            <span className="font-medium">
                              {item.courseCode}
                            </span>
                            <span className="hidden sm:inline">•</span>
                            <span className="truncate">{item.courseTitle}</span>
                          </div>
                        </div>
                      </div>

                      {/* Draft Badge */}
                      <div className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                        <span className="w-2 h-2 bg-gray-400 rounded-full mr-2"></span>
                        Draft
                      </div>
                    </div>

                    {/* Right Section - Actions */}
                    <div className="flex lg:flex-col gap-2 flex-wrap lg:flex-nowrap">
                      {/* Desktop Actions (lg and up) */}
                      <div className="hidden lg:flex gap-2">
                        <button
                          onClick={() => handleUpdate(item)}
                          className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors duration-200 font-medium text-sm"
                          title="Publish"
                        >
                          <ArrowUpTrayIcon className="w-4 h-4" />
                          Publish
                        </button>
                        <button
                          onClick={() =>
                            isAssignment
                              ? navigate("/app/courses/createassignment", {
                                  state: { item, from },
                                })
                              : navigate("/app/courses/createannouncement", {
                                  state: {
                                    item,
                                    from: "/app/courses/announcements",
                                  },
                                })
                          }
                          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200 font-medium text-sm"
                          title="Edit"
                        >
                          <PencilIcon className="w-4 h-4" />
                          Edit
                        </button>
                      </div>

                      <div className="hidden lg:flex gap-2">
                        <button
                          onClick={() =>
                            navigate("/app/courses/details", {
                              state: { data: item },
                            })
                          }
                          className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors duration-200 font-medium text-sm"
                          title="View Details"
                        >
                          <EyeIcon className="w-4 h-4" />
                          View
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors duration-200 font-medium text-sm"
                          title="Delete"
                        >
                          <TrashIcon className="w-4 h-4" />
                          Delete
                        </button>
                      </div>

                      {/* Mobile/Tablet Actions (below lg) */}
                      <div className="flex lg:hidden gap-2 w-full">
                        <button
                          onClick={() => handleUpdate(item)}
                          className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors duration-200 font-medium text-sm"
                        >
                          <ArrowUpTrayIcon className="w-4 h-4" />
                          Publish
                        </button>
                        <button
                          onClick={() =>
                            isAssignment
                              ? navigate("/app/courses/createassignment", {
                                  state: { item, from },
                                })
                              : navigate("/app/courses/createannouncement", {
                                  state: {
                                    item,
                                    from: "/app/courses/announcements",
                                  },
                                })
                          }
                          className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200 font-medium text-sm"
                        >
                          <PencilIcon className="w-4 h-4" />
                          Edit
                        </button>
                      </div>

                      <div className="flex lg:hidden gap-2 w-full">
                        <button
                          onClick={() =>
                            navigate("/app/courses/details", {
                              state: { data: item },
                            })
                          }
                          className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors duration-200 font-medium text-sm"
                        >
                          <EyeIcon className="w-4 h-4" />
                          View
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors duration-200 font-medium text-sm"
                        >
                          <TrashIcon className="w-4 h-4" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 sm:p-16 md:p-20 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                {isAssignment ? (
                  <DocumentTextIcon className="text-gray-400 w-8 h-8 sm:w-10 sm:h-10" />
                ) : (
                  <MegaphoneIcon className="text-gray-400 w-8 h-8 sm:w-10 sm:h-10" />
                )}
              </div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-800 mb-2">
                No Drafts Available
              </h3>
              <p className="text-sm sm:text-base text-gray-500">
                You don't have any draft{" "}
                {isAssignment ? "assignments" : "announcements"} at the moment.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Draft;
