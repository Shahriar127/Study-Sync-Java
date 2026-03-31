import {
  Bars3Icon,
  Bars4Icon,
  BoldIcon,
  ItalicIcon,
  PencilIcon,
  PhotoIcon,
  Squares2X2Icon,
  SwatchIcon,
  UnderlineIcon,
} from "@heroicons/react/24/outline";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { ChromePicker } from "react-color";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { postData, updateData, uploadFile } from "../Server/Axios/api";

const NewAssignment = () => {
  const [textSize, setTextSize] = useState(12);
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [textUnderline, setTextUnderline] = useState(false);
  const [bgColor, setBgColor] = useState();
  const [textColor, setTextColor] = useState();
  const [textAlign, setTextAlign] = useState();
  const [showBgPicker, setShowBgPicker] = useState(false);
  const [showTextPicker, setShowTextPicker] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const pickerRef = useRef(null);
  const fileInputRef = useRef(null);
  const location = useLocation();
  const item = location.state?.item;
  const from = location.state?.from;
  const user = useSelector((state) => state.logIn.user);
  const teacherId = user.role === 0 ? user.studentsId : user.teachersId;

  const [formData, setFormData] = useState({
    name: "",
    teacherId,
    description: "",
    courseTitle: "",
    courseCode: "",
    assignDate: "",
    dueDate: "",
    points: "",
    submissionType: "",
    publish: "",
    documentId: "",
    filePath: "",
  });

  useEffect(() => {
    if (item) {
      setFormData({
        name: item.name ?? "",
        description: item.description ?? "",
        courseTitle: item.courseTitle ?? "",
        courseCode: item.courseCode ?? "",
        assignDate: item.assignDate ?? "",
        dueDate: item.dueDate ?? "",
        points: item.points ?? "",
        submissionType: item.submissionType ?? "",
        publish: item.publish ?? false,
        documentId: item.documentId ?? "",
        filePath: item.filePath ?? "",
      });

      // Set the file after setting formData
      if (item.filePath) {
        setSelectedFile(item.filePath);
      }
    }

    const handleClickOutside = (event) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target)) {
        setShowBgPicker(false);
        setShowTextPicker(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [item]);

  const handlePostData = useMutation({
    mutationFn: postData,
    onSuccess: (data) => {
      console.log("Assignment submitted successfully:", data);
      alert("Assignment submitted successfully!");
      resetForm();
    },
    onError: (error) => {
      console.error("Failed to submit assignment:", error);
      alert(
        `Failed to submit assignment: ${
          error.response?.data?.message || error.message
        }`
      );
    },
  });

  const uploadFiles = useMutation({
    mutationFn: uploadFile,
    onError: (error) => {
      console.error("File upload error:", error);
    },
  });

  const handleEditData = useMutation({
    mutationFn: updateData,
    onSuccess: (data) => {
      console.log("Assignment updated successfully:", data);
      alert("Assignment updated successfully!");
      resetForm();
    },
    onError: (error) => {
      console.error("Failed to update assignment:", error);
      alert(
        `Failed to update assignment: ${
          error.response?.data?.message || error.message
        }`
      );
    },
  });

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      courseTitle: "",
      courseCode: "",
      assignDate: "",
      dueDate: "",
      points: "",
      submissionType: "",
      publish: "",
    });
    setSelectedFile(null);
    setTextSize(12);
    setIsBold(false);
    setIsItalic(false);
    setTextUnderline(false);
    setBgColor(undefined);
    setTextColor(undefined);
    setTextAlign(undefined);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e, isPublish) => {
    e.preventDefault();
    console.log("Submit started, isPublish:", isPublish);
    console.log("Form data before submission:", formData);

    let dataToSubmit = { ...formData, publish: isPublish };

    // Only upload if selectedFile is a File object (not a string URL from existing data)
    if (selectedFile && typeof selectedFile !== "string") {
      console.log("Uploading file:", selectedFile);
      const fileData = new FormData();
      fileData.append("uploaderId", teacherId);
      fileData.append("file", selectedFile);

      try {
        const uploadResponse = await uploadFiles.mutateAsync(fileData);
        console.log("File upload response:", uploadResponse);
        dataToSubmit = {
          ...dataToSubmit,
          documentId: uploadResponse.uniqueId,
          filePath: uploadResponse.url,
        };
      } catch (error) {
        console.error("File upload failed:", error);
        alert(
          `File upload failed: ${
            error.response?.data?.message || error.message
          }`
        );
        return;
      }
    }

    console.log("Data to submit:", dataToSubmit);

    if (
      !dataToSubmit.assignDate ||
      !dataToSubmit.courseCode ||
      !dataToSubmit.courseTitle ||
      !dataToSubmit.points ||
      !dataToSubmit.dueDate ||
      !dataToSubmit.submissionType
    ) {
      alert("Fill All Field");
      return;
    }

    if (from === "/app/courses/draft") {
      console.log("Updating assignment with id:", item.id);
      handleEditData.mutate({ id: item.id, data: dataToSubmit });
    } else {
      console.log("Creating new assignment");
      handlePostData.mutate(dataToSubmit);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
        {/* Header */}
        <div className="mb-6 sm:mb-8 lg:mb-10">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-2">
            {from === "/app/courses/draft"
              ? "Edit Assignment"
              : "Create New Assignment"}
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Fill in the details below to create or update an assignment
          </p>
        </div>

        <form className="space-y-6 sm:space-y-8">
          {/* Assignment Name Section */}
          <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 lg:p-8 border border-gray-200 hover:shadow-xl transition-all duration-300">
            <label
              htmlFor="assignmentName"
              className="block text-base sm:text-lg lg:text-xl font-semibold text-gray-800 mb-4"
            >
              Assignment Name
              <span className="text-red-500 ml-1">*</span>
            </label>
            <input
              type="text"
              name="assignmentName"
              id="assignmentName"
              value={formData.name}
              required
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full outline-none focus:ring-2 focus:ring-blue-500 border border-gray-300 rounded-xl p-3 sm:p-4 lg:p-5 transition-all duration-200 hover:border-blue-400"
              style={{
                backgroundColor: bgColor,
                color: textColor,
                textAlign: textAlign,
                fontSize: `${textSize}px`,
                fontWeight: isBold ? "bold" : "normal",
                fontStyle: isItalic ? "italic" : "normal",
                textDecoration: textUnderline ? "underline" : "none",
              }}
              placeholder="Enter assignment name..."
            />

            <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-4 sm:mt-5 bg-gray-50 p-3 sm:p-4 rounded-xl border border-gray-200">
              {/* Font Size */}
              <div className="flex items-center gap-2">
                <span className="text-xs sm:text-sm text-gray-600 font-medium">
                  Size:
                </span>
                <select
                  value={textSize}
                  onChange={(e) => setTextSize(parseInt(e.target.value))}
                  className="border border-gray-300 rounded-lg p-2 text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                >
                  {Array.from({ length: 20 }, (_, i) => 10 + i * 2).map(
                    (value) => (
                      <option key={value} value={value}>
                        {value}px
                      </option>
                    )
                  )}
                </select>
              </div>

              {/* Divider */}
              <div className="h-8 w-px bg-gray-300 hidden sm:block"></div>

              {/* Text Formatting Buttons */}
              <div className="flex items-center gap-1 sm:gap-2">
                <button
                  type="button"
                  className={`p-2 border rounded-lg transition-all duration-200 hover:scale-105 ${
                    isBold
                      ? "bg-blue-500 text-white border-blue-500"
                      : "bg-white hover:bg-gray-100 border-gray-300"
                  }`}
                  onClick={() => setIsBold(!isBold)}
                  title="Bold"
                >
                  <BoldIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
                <button
                  type="button"
                  className={`p-2 border rounded-lg transition-all duration-200 hover:scale-105 ${
                    isItalic
                      ? "bg-blue-500 text-white border-blue-500"
                      : "bg-white hover:bg-gray-100 border-gray-300"
                  }`}
                  onClick={() => setIsItalic(!isItalic)}
                  title="Italic"
                >
                  <ItalicIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
                <button
                  type="button"
                  className={`p-2 border rounded-lg transition-all duration-200 hover:scale-105 ${
                    textUnderline
                      ? "bg-blue-500 text-white border-blue-500"
                      : "bg-white hover:bg-gray-100 border-gray-300"
                  }`}
                  onClick={() => setTextUnderline(!textUnderline)}
                  title="Underline"
                >
                  <UnderlineIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
              </div>

              {/* Divider */}
              <div className="h-8 w-px bg-gray-300 hidden sm:block"></div>

              {/* Color Pickers */}
              <div className="flex items-center gap-1 sm:gap-2">
                <button
                  type="button"
                  className="p-2 border border-gray-300 rounded-lg bg-white hover:bg-gray-100 transition-all duration-200 hover:scale-105"
                  onClick={() => setShowBgPicker(!showBgPicker)}
                  title="Background Color"
                >
                  <SwatchIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
                <button
                  type="button"
                  className="p-2 border border-gray-300 rounded-lg bg-white hover:bg-gray-100 transition-all duration-200 hover:scale-105"
                  onClick={() => setShowTextPicker(!showTextPicker)}
                  title="Text Color"
                >
                  <PencilIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
              </div>

              {/* Divider */}
              <div className="h-8 w-px bg-gray-300 hidden sm:block"></div>

              {/* Text Alignment */}
              <div className="flex items-center gap-1 sm:gap-2">
                <button
                  type="button"
                  className={`p-2 border rounded-lg transition-all duration-200 hover:scale-105 ${
                    textAlign === "left"
                      ? "bg-blue-500 text-white border-blue-500"
                      : "bg-white hover:bg-gray-100 border-gray-300"
                  }`}
                  onClick={() => setTextAlign("left")}
                  title="Align Left"
                >
                  <Bars3Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
                <button
                  type="button"
                  className={`p-2 border rounded-lg transition-all duration-200 hover:scale-105 ${
                    textAlign === "center"
                      ? "bg-blue-500 text-white border-blue-500"
                      : "bg-white hover:bg-gray-100 border-gray-300"
                  }`}
                  onClick={() => setTextAlign("center")}
                  title="Align Center"
                >
                  <Squares2X2Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
                <button
                  type="button"
                  className={`p-2 border rounded-lg transition-all duration-200 hover:scale-105 ${
                    textAlign === "right"
                      ? "bg-blue-500 text-white border-blue-500"
                      : "bg-white hover:bg-gray-100 border-gray-300"
                  }`}
                  onClick={() => setTextAlign("right")}
                  title="Align Right"
                >
                  <Bars4Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
              </div>

              {/* Divider */}
              <div className="h-8 w-px bg-gray-300 hidden sm:block"></div>

              {/* File Upload */}
              <div className="relative inline-block">
                <input
                  type="file"
                  accept="image/*,application/pdf,.doc,.docx"
                  id="fileInput"
                  ref={fileInputRef}
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      setSelectedFile(e.target.files[0]);
                    }
                  }}
                />
                <label
                  htmlFor="fileInput"
                  className="cursor-pointer p-2 border border-gray-300 rounded-lg bg-white hover:bg-gray-100 inline-flex items-center transition-all duration-200 hover:scale-105"
                  title="Upload File"
                >
                  <PhotoIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                </label>
              </div>
            </div>
          </div>

          {/* Assignment Description Section */}
          <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 lg:p-8 border border-gray-200 hover:shadow-xl transition-all duration-300">
            <label
              htmlFor="assignmentDescription"
              className="block text-base sm:text-lg lg:text-xl font-semibold text-gray-800 mb-4"
            >
              Assignment Description
            </label>
            <textarea
              name="assignmentDescription"
              id="assignmentDescription"
              rows={6}
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="w-full outline-none focus:ring-2 focus:ring-blue-500 border border-gray-300 rounded-xl p-3 sm:p-4 lg:p-5 transition-all duration-200 hover:border-blue-400 resize-none"
              style={{
                backgroundColor: bgColor,
                color: textColor,
                textAlign: textAlign,
                fontSize: `${textSize}px`,
                fontWeight: isBold ? "bold" : "normal",
                fontStyle: isItalic ? "italic" : "normal",
                textDecoration: textUnderline ? "underline" : "none",
              }}
              placeholder="Enter assignment description..."
            />

            {selectedFile && (
              <div className="mt-4 flex flex-wrap gap-3">
                {(() => {
                  // Handle both File objects and string URLs
                  const isFileObject = selectedFile instanceof File;
                  const url = isFileObject
                    ? URL.createObjectURL(selectedFile)
                    : selectedFile;
                  const fileName = isFileObject
                    ? selectedFile.name
                    : "Uploaded File";
                  const isImage = isFileObject
                    ? selectedFile.type.startsWith("image/")
                    : /\.(jpg|jpeg|png|gif|webp)$/i.test(selectedFile);

                  const removeFile = () => {
                    setSelectedFile(null);
                    if (fileInputRef.current) {
                      fileInputRef.current.value = "";
                    }
                  };

                  if (isImage) {
                    return (
                      <div className="relative group">
                        <img
                          src={url}
                          alt={fileName}
                          className="h-24 w-24 sm:h-32 sm:w-32 object-cover border-2 border-gray-300 rounded-xl shadow-md group-hover:shadow-lg transition-all duration-200"
                        />
                        <button
                          type="button"
                          className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 text-white rounded-full h-6 w-6 flex items-center justify-center text-sm font-bold shadow-lg transition-all duration-200 hover:scale-110"
                          onClick={removeFile}
                          title="Remove file"
                        >
                          ×
                        </button>
                      </div>
                    );
                  } else {
                    return (
                      <div className="relative text-gray-700 text-xs sm:text-sm border-2 border-gray-300 p-2 sm:p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-all duration-200 shadow-md max-w-xs truncate">
                        {fileName}
                        <button
                          type="button"
                          className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 text-white rounded-full h-6 w-6 flex items-center justify-center text-sm font-bold shadow-lg transition-all duration-200 hover:scale-110"
                          onClick={removeFile}
                          title="Remove file"
                        >
                          ×
                        </button>
                      </div>
                    );
                  }
                })()}
              </div>
            )}
          </div>

          {/* Color Pickers */}
          {showBgPicker && (
            <div
              ref={pickerRef}
              className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[100] shadow-2xl rounded-lg"
            >
              <ChromePicker
                color={bgColor}
                onChangeComplete={(color) => setBgColor(color.hex)}
              />
            </div>
          )}
          {showTextPicker && (
            <div
              ref={pickerRef}
              className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[100] shadow-2xl rounded-lg"
            >
              <ChromePicker
                color={textColor}
                onChangeComplete={(color) => setTextColor(color.hex)}
              />
            </div>
          )}

          {/* Course Details Section */}
          <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 lg:p-8 border border-gray-200 hover:shadow-xl transition-all duration-300">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-800 mb-4 sm:mb-6">
              Course Information
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label
                  htmlFor="courseTitle"
                  className="block text-sm sm:text-base lg:text-lg font-medium text-gray-700 mb-2"
                >
                  Course Title
                  <span className="text-red-500 ml-1">*</span>
                </label>
                <input
                  type="text"
                  name="courseTitle"
                  id="courseTitle"
                  value={formData.courseTitle}
                  required
                  onChange={(e) =>
                    setFormData({ ...formData, courseTitle: e.target.value })
                  }
                  className="w-full focus:outline-none focus:ring-2 focus:ring-blue-500 border border-gray-300 rounded-xl p-3 sm:p-4 transition-all duration-200 hover:border-blue-400"
                  placeholder="e.g., Advanced Mathematics"
                />
              </div>
              <div>
                <label
                  htmlFor="courseCode"
                  className="block text-sm sm:text-base lg:text-lg font-medium text-gray-700 mb-2"
                >
                  Course Code
                  <span className="text-red-500 ml-1">*</span>
                </label>
                <input
                  type="text"
                  name="courseCode"
                  id="courseCode"
                  value={formData.courseCode}
                  required
                  onChange={(e) =>
                    setFormData({ ...formData, courseCode: e.target.value })
                  }
                  className="w-full focus:outline-none focus:ring-2 focus:ring-blue-500 border border-gray-300 rounded-xl p-3 sm:p-4 transition-all duration-200 hover:border-blue-400"
                  placeholder="e.g., MATH301"
                />
              </div>
            </div>
          </div>

          {/* Points and Dates Section */}
          <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 lg:p-8 border border-gray-200 hover:shadow-xl transition-all duration-300">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-800 mb-4 sm:mb-6">
              Assignment Details
            </h2>

            <div className="mb-4 sm:mb-6">
              <label
                htmlFor="points"
                className="block text-sm sm:text-base lg:text-lg font-medium text-gray-700 mb-2"
              >
                Points
                <span className="text-red-500 ml-1">*</span>
              </label>
              <input
                type="text"
                name="points"
                id="points"
                value={formData.points}
                required
                onChange={(e) =>
                  setFormData({ ...formData, points: e.target.value })
                }
                className="w-full focus:outline-none focus:ring-2 focus:ring-blue-500 border border-gray-300 rounded-xl p-3 sm:p-4 transition-all duration-200 hover:border-blue-400"
                placeholder="e.g., 100"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label
                  htmlFor="assignDate"
                  className="block text-sm sm:text-base lg:text-lg font-medium text-gray-700 mb-2"
                >
                  Assign Date
                  <span className="text-red-500 ml-1">*</span>
                </label>
                <input
                  type="date"
                  name="assignDate"
                  id="assignDate"
                  required
                  className="w-full focus:outline-none focus:ring-2 focus:ring-blue-500 border border-gray-300 rounded-xl p-3 sm:p-4 transition-all duration-200 hover:border-blue-400"
                  min={new Date().toISOString().split("T")[0]}
                  value={formData.assignDate}
                  onChange={(e) =>
                    setFormData({ ...formData, assignDate: e.target.value })
                  }
                />
              </div>
              <div>
                <label
                  htmlFor="dueDate"
                  className="block text-sm sm:text-base lg:text-lg font-medium text-gray-700 mb-2"
                >
                  Due Date
                  <span className="text-red-500 ml-1">*</span>
                </label>
                <input
                  type="date"
                  name="dueDate"
                  id="dueDate"
                  required
                  className="w-full focus:outline-none focus:ring-2 focus:ring-blue-500 border border-gray-300 rounded-xl p-3 sm:p-4 transition-all duration-200 hover:border-blue-400 disabled:bg-gray-100 disabled:cursor-not-allowed"
                  min={
                    formData.assignDate ||
                    new Date().toISOString().split("T")[0]
                  }
                  disabled={!formData.assignDate}
                  value={formData.dueDate}
                  onChange={(e) =>
                    setFormData({ ...formData, dueDate: e.target.value })
                  }
                />
              </div>
            </div>
          </div>

          {/* Submission Type Section */}
          <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 lg:p-8 border border-gray-200 hover:shadow-xl transition-all duration-300">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-800 mb-4 sm:mb-6">
              Submission Type
              <span className="text-red-500 ml-1">*</span>
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-8">
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="radio"
                  name="submissionType"
                  id="online"
                  value="online"
                  checked={formData.submissionType === "online"}
                  onChange={(e) =>
                    setFormData({ ...formData, submissionType: e.target.value })
                  }
                  className="w-5 h-5 text-blue-600 focus:ring-2 focus:ring-blue-500 cursor-pointer"
                />
                <span className="text-sm sm:text-base lg:text-lg text-gray-700 group-hover:text-blue-600 transition-colors duration-200">
                  Online Submission
                </span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="radio"
                  name="submissionType"
                  id="offline"
                  value="offline"
                  checked={formData.submissionType === "offline"}
                  onChange={(e) =>
                    setFormData({ ...formData, submissionType: e.target.value })
                  }
                  className="w-5 h-5 text-blue-600 focus:ring-2 focus:ring-blue-500 cursor-pointer"
                />
                <span className="text-sm sm:text-base lg:text-lg text-gray-700 group-hover:text-blue-600 transition-colors duration-200">
                  Offline Submission
                </span>
              </label>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-2xl z-50 p-4 sm:p-6">
            <div className="max-w-7xl mx-auto flex justify-end items-center gap-3 sm:gap-4">
              <button
                type="button"
                className="text-sm sm:text-base lg:text-lg font-semibold border-2 border-blue-600 rounded-xl bg-white text-blue-600 py-2 sm:py-3 px-6 sm:px-10 lg:px-12 cursor-pointer transition-all duration-200 hover:bg-blue-50 hover:scale-105 active:scale-95 shadow-md hover:shadow-lg"
                onClick={(e) => handleSubmit(e, false)}
              >
                Save Draft
              </button>
              <button
                type="button"
                className="text-sm sm:text-base lg:text-lg font-semibold border-2 border-blue-600 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-white py-2 sm:py-3 px-6 sm:px-10 lg:px-12 cursor-pointer transition-all duration-200 hover:from-blue-700 hover:to-blue-800 hover:scale-105 active:scale-95 shadow-md hover:shadow-lg"
                onClick={(e) => handleSubmit(e, true)}
              >
                Publish Now
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewAssignment;
