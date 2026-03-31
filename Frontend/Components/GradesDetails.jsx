import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useParams } from "react-router-dom";
import { setValue } from "../Redux/searchValueSlice";
import { getGrades, getStudentInfo, updateGrade } from "../Server/Axios/api";
// import Error from "./Error";
// import Loading from "./Loading";
import Search from "./Search";

const GradesDetails = () => {
  const user = useSelector((state) => state.logIn.user);
  const isTeacher = user.role !== 0; // Set this based on your auth logic
  const { courseCode } = useParams();
  const location = useLocation();
  const courseTitle = location?.state?.courseTitle ?? "";
  const dispatch = useDispatch();
  const value = useSelector((state) => state.search.value).toLowerCase();
  const queryClient = useQueryClient();
  const [pendingUpdates, setPendingUpdates] = useState({});

  const {
    data: grades,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["grades", courseCode],
    queryFn: () => getGrades(courseCode),
  });

  const {
    data: studentInfo,
    isPending: P,
    isError: E,
  } = useQuery({
    queryKey: ["studentInfo"],
    queryFn: getStudentInfo,
  });

  const updateGradeMutation = useMutation({
    mutationFn: (updates) => updateGrade({ courseCode, updates }),
    onSuccess: () => {
      queryClient.invalidateQueries(["grades", courseCode]);
    },
  });

  useEffect(() => {
    dispatch(setValue(""));
    return () => {
      dispatch(setValue(""));
    };
  }, [dispatch]);

  // Add null safety for loading and error states
  // If loading or data is missing, show Loading
//   if (isPending || P || !grades) return <Loading />;
//   // If error or studentInfo missing, show Error
//   if (isError || E || !studentInfo) return <Error />;

  // Null-safe mapping for grades and studentInfo
  const data = (grades ?? []).map((grade) => {
    const match = (studentInfo ?? []).find(
      (student) => String(student?.studentsId) === String(grade?.studentId)
    );
    return {
      ...grade,
      courseTitle,
      // keep the original grade.studentId as fallback if we can't find studentInfo
      studentId: match?.studentsId ?? grade?.studentId,
      studentName: match?.studentName ?? "",
    };
  });

  // Null-safe filtering and sorting for data
  const filterData = value
    ? (data ?? [])
        .filter(
          (item) =>
            item?.courseCode?.toLowerCase().includes(value) ||
            item?.courseTitle?.toLowerCase().includes(value) ||
            item?.studentId?.toLowerCase().includes(value) ||
            item?.studentName?.toLowerCase().includes(value)
        )
        .sort((a, b) => (a?.studentId ?? "").localeCompare(b?.studentId ?? ""))
    : (data ?? []).sort((a, b) => (a?.studentId ?? "").localeCompare(b?.studentId ?? ""));

  const handleScoreChange = (studentId, field, newValue) => {
    if (!isTeacher) return;

    // Store the update in pending updates
    setPendingUpdates((prev) => {
      // Get the base data (either from pending updates or original data)
      const baseStudent = prev[studentId] || {
        studentId,
        ctScores: [...((data.find((s) => s.studentId === studentId)?.ctScores) ?? [])],
        assignmentScores: [
          ...((data.find((s) => s.studentId === studentId)?.assignmentScores) ?? []),
        ],
        avg: 0,
      };

      // Create a new copy of the arrays to avoid mutation
      const updatedStudent = {
        studentId,
        ctScores: [...(baseStudent.ctScores ?? [])],
        assignmentScores: [...(baseStudent.assignmentScores ?? [])],
        avg: 0,
      };

      // Update the specific field
      if (field.startsWith("ct")) {
        const index = parseInt(field.replace("ct", "")) - 1;
        updatedStudent.ctScores[index] = parseFloat(newValue) || 0;
      } else if (field.startsWith("assignment")) {
        const index = parseInt(field.replace("assignment", "")) - 1;
        updatedStudent.assignmentScores[index] = parseFloat(newValue) || 0;
      }

      // Calculate new average
      const allScores = [
        ...(updatedStudent.ctScores ?? []),
        ...(updatedStudent.assignmentScores ?? []),
      ];
      const sum = allScores.reduce((acc, score) => acc + score, 0);
      updatedStudent.avg = allScores.length
        ? parseFloat((sum / allScores.length).toFixed(1))
        : 0;

      return {
        ...prev,
        [studentId]: updatedStudent,
      };
    });
  };

  const handleSaveAllUpdates = () => {
    if (Object.keys(pendingUpdates).length === 0) {
      alert("No changes to save!");
      return;
    }

    // Convert pending updates object to array
    const updatesArray = Object.values(pendingUpdates);

    // Debug: log payload so you can inspect in browser devtools/network
    console.log("Saving grade updates for course:", courseCode);
    console.log("updatesArray:", updatesArray);

    // Send all updates to backend
    updateGradeMutation.mutate(updatesArray, {
      onSuccess: () => {
        setPendingUpdates({});
        alert("All changes saved successfully!");
      },
      onError: (error) => {
        console.error("Failed to save changes:", error);
        alert("Failed to save changes. Please try again.");
      },
    });
  };

  const ScoreInput = ({ value, studentId, field, className = "" }) => {
    // Get the pending value if it exists, otherwise use the original value
    const getCurrentValue = () => {
      if (pendingUpdates[studentId]) {
        if (field.startsWith("ct")) {
          const index = parseInt(field.replace("ct", "")) - 1;
          return pendingUpdates[studentId].ctScores[index];
        } else if (field.startsWith("assignment")) {
          const index = parseInt(field.replace("assignment", "")) - 1;
          return pendingUpdates[studentId].assignmentScores[index];
        }
      }
      return value;
    };

    const currentValue = getCurrentValue();
    const [localValue, setLocalValue] = useState(currentValue);

    // Update localValue when pendingUpdates changes
    useEffect(() => {
      setLocalValue(currentValue);
    }, [currentValue]);

    const handleBlur = () => {
      if (localValue !== value && isTeacher) {
        handleScoreChange(studentId, field, localValue);
      }
    };

    if (!isTeacher) {
      return (
        <span className={`block w-full text-center ${className}`}>{value}</span>
      );
    }

    return (
      <input
        type="text"
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        onBlur={handleBlur}
        className={`w-full text-center border-0 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-1 ${className} ${
          isTeacher ? "bg-blue-50 hover:bg-blue-100" : "bg-transparent"
        }`}
        disabled={!isTeacher}
      />
    );
  };

  const CardScoreInput = ({ value, studentId, field }) => {
    // Get the pending value if it exists, otherwise use the original value
    const getCurrentValue = () => {
      if (pendingUpdates[studentId]) {
        if (field.startsWith("ct")) {
          const index = parseInt(field.replace("ct", "")) - 1;
          return pendingUpdates[studentId].ctScores[index];
        } else if (field.startsWith("assignment")) {
          const index = parseInt(field.replace("assignment", "")) - 1;
          return pendingUpdates[studentId].assignmentScores[index];
        }
      }
      return value;
    };

    const currentValue = getCurrentValue();
    const [localValue, setLocalValue] = useState(currentValue);

    // Update localValue when pendingUpdates changes
    useEffect(() => {
      setLocalValue(currentValue);
    }, [currentValue]);

    const handleBlur = () => {
      if (localValue !== value && isTeacher) {
        handleScoreChange(studentId, field, localValue);
      }
    };

    if (!isTeacher) {
      return <p className="font-semibold">{value}</p>;
    }

    return (
      <input
        type="text"
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        onBlur={handleBlur}
        className="w-full text-center font-semibold border border-gray-300 rounded px-1 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-blue-50"
      />
    );
  };

  return (
    <div className="h-full w-full p-3 sm:p-4 md:p-6 lg:p-10 space-y-3 sm:space-y-4">
      {/* Search and Save Button */}
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 items-stretch">
        <div className="flex-1">
          <Search />
        </div>
        {isTeacher && (
          <button
            onClick={handleSaveAllUpdates}
            disabled={
              Object.keys(pendingUpdates).length === 0 ||
              updateGradeMutation.isPending
            }
            className={`px-6 p-4 rounded-[10px] font-semibold text-sm sm:text-base text-white transition-all whitespace-nowrap ${
              Object.keys(pendingUpdates).length === 0 ||
              updateGradeMutation.isPending
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 active:scale-95"
            }`}
          >
            {updateGradeMutation.isPending ? (
              <span className="flex items-center justify-center gap-2">
                <svg
                  className="animate-spin h-4 w-4 sm:h-5 sm:w-5"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                <span className="hidden sm:inline">Saving...</span>
                <span className="inline sm:hidden">Saving</span>
              </span>
            ) : (
              <>
                <span className="hidden sm:inline">
                  Save Changes
                  {Object.keys(pendingUpdates).length > 0
                    ? ` (${Object.keys(pendingUpdates).length})`
                    : ""}
                </span>
                <span className="inline sm:hidden">
                  Save
                  {Object.keys(pendingUpdates).length > 0
                    ? ` (${Object.keys(pendingUpdates).length})`
                    : ""}
                </span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Table View - above 1300px */}
      <div className="hidden min-[1300px]:block overflow-x-auto">
        <table className="border border-black border-collapse w-full min-w-full">
          <thead>
            <tr>
              <th className="border border-black px-2 md:px-3 lg:px-4 py-2 text-center text-sm lg:text-base">
                No
              </th>
              <th className="border border-black px-2 md:px-3 lg:px-4 py-2 text-center text-sm lg:text-base">
                Student ID
              </th>
              <th className="border border-black px-2 md:px-3 lg:px-4 py-2 text-center text-sm lg:text-base">
                Student Name
              </th>
              <th className="border border-black px-2 md:px-3 lg:px-4 py-2 text-center text-sm lg:text-base">
                CT-1
              </th>
              <th className="border border-black px-2 md:px-3 lg:px-4 py-2 text-center text-sm lg:text-base">
                CT-2
              </th>
              <th className="border border-black px-2 md:px-3 lg:px-4 py-2 text-center text-sm lg:text-base">
                CT-3
              </th>
              <th className="border border-black px-2 md:px-3 lg:px-4 py-2 text-center text-sm lg:text-base">
                Assign-1
              </th>
              <th className="border border-black px-2 md:px-3 lg:px-4 py-2 text-center text-sm lg:text-base">
                Assign-2
              </th>
              <th className="border border-black px-2 md:px-3 lg:px-4 py-2 text-center text-sm lg:text-base">
                Average
              </th>
            </tr>
          </thead>
          <tbody>
            {filterData.map((item, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="border border-black px-2 md:px-3 lg:px-4 py-2 text-center text-sm lg:text-base">
                  {index + 1}
                </td>
                <td className="border border-black px-2 md:px-3 lg:px-4 py-2 text-center text-sm lg:text-base">
                  {item.studentId}
                </td>
                <td className="border border-black px-2 md:px-3 lg:px-4 py-2 text-center text-sm lg:text-base">
                  {item.studentName}
                </td>
            {(item?.ctScores ?? []).map((ct, i) => (
                  <td
                    key={i}
                    className="border border-black px-2 md:px-3 lg:px-4 py-2 text-center text-sm lg:text-base"
                  >
                    <ScoreInput
                      value={ct}
                      studentId={item.studentId}
                      field={`ct${i + 1}`}
                      className="text-sm lg:text-base"
                    />
                  </td>
                ))}
            {(item?.assignmentScores ?? []).map((ass, i) => (
                  <td
                    key={i}
                    className="border border-black px-2 md:px-3 lg:px-4 py-2 text-center text-sm lg:text-base"
                  >
                    <ScoreInput
                      value={ass}
                      studentId={item.studentId}
                      field={`assignment${i + 1}`}
                      className="text-sm lg:text-base"
                    />
                  </td>
                ))}
                <td className="border border-black px-2 md:px-3 lg:px-4 py-2 text-center text-sm lg:text-base font-semibold">
                  {pendingUpdates[item.studentId]?.avg ?? item.avg}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Card View - Below 1300px */}
      <div className="block min-[1300px]:hidden space-y-3">
        {filterData.map((item, index) => (
          <div
            key={index}
            className="border-2 border-black rounded-lg p-4 bg-white shadow-sm"
          >
            {/* Header */}
            <div className="flex justify-between items-start mb-3 pb-3 border-b border-gray-300">
              <div className="flex-1">
                <p className="text-xs text-gray-600 mb-1">
                  Student #{index + 1}
                </p>
                <p className="font-semibold text-sm">{item.studentName}</p>
                <p className="text-xs text-gray-600 mt-1">{item.studentId}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-600">Average</p>
                <p className="text-xl font-bold text-blue-600">
                  {pendingUpdates[item.studentId]?.avg ?? item.avg}
                </p>
              </div>
            </div>

            {/* Scores Grid */}
            <div className="space-y-2">
              {/* CT Scores */}
              <div>
                <p className="text-xs font-semibold text-gray-700 mb-1">
                  Class Tests
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(item?.ctScores ?? []).map((ct, i) => (
                    <div
                      key={i}
                      className="border border-gray-300 rounded p-2 text-center"
                    >
                      <p className="text-xs text-gray-600 mb-1">CT-{i + 1}</p>
                      <CardScoreInput
                        value={ct}
                        studentId={item.studentId}
                        field={`ct${i + 1}`}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Assignment Scores */}
              <div>
                <p className="text-xs font-semibold text-gray-700 mb-1">
                  Assignments
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {(item?.assignmentScores ?? []).map((ass, i) => (
                    <div
                      key={i}
                      className="border border-gray-300 rounded p-2 text-center"
                    >
                      <p className="text-xs text-gray-600 mb-1">
                        Assignment-{i + 1}
                      </p>
                      <CardScoreInput
                        value={ass}
                        studentId={item.studentId}
                        field={`assignment${i + 1}`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filterData.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            No grades found matching your search.
          </p>
        </div>
      )}
    </div>
  );
};

export default GradesDetails;
