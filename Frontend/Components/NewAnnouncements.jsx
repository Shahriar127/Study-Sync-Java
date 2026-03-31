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
import { patchData, postAnnouncements, uploadFile } from "../Server/Axios/api";

const NewAnnouncement = () => {
  const [showBgPicker, setShowBgPicker] = useState(false);
  const [showTextPicker, setShowTextPicker] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const pickerRef = useRef(null);
  const fileInputRef = useRef(null);
  const location = useLocation();
  const item = location.state?.item ?? null;
  const from = location.state?.from ?? null;
  const user = useSelector((state) => state.logIn.user);
  const teacherId = user.role === 0 ? user.studentsId : user.teachersId;
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    courseTitle: "",
    courseCode: "",
    assignDate: "",
    dueDate: "",
    teacherId,
    style: {
      textSize: 12,
      isBold: false,
      isItalic: false,
      textUnderline: false,
      bgColor: undefined,
      textColor: undefined,
      textAlign: undefined,
    },
    documentId: "",
    filePath: "",
    publish: false,
  });

  const postData = useMutation({
    mutationFn:
      from === "/app/courses/announcements" ? patchData : postAnnouncements,
    onSuccess: () => {
      alert("Announcements Added Successfully");
      resetForm();
    },
    onError: (err) => {
      console.error("Failed To Announcements Add:", err);
      console.error("Error response:", err.response?.data);
      alert(
        `Failed to add item: ${err.response?.data?.message || err.message}`
      );
    },
  });

  const uploadFiles = useMutation({
    mutationFn: uploadFile,
    onError: (error) => {
      console.error("File upload error:", error);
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
      teacherId,
      style: {
        textSize: 12,
        isBold: false,
        isItalic: false,
        textUnderline: false,
        bgColor: undefined,
        textColor: undefined,
        textAlign: undefined,
      },
      documents: "",
      documentId: "",
      filePath: "",
      publish: false,
    });
    setSelectedFile(null);
    setShowBgPicker(false);
    setShowTextPicker(false);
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
      !dataToSubmit.name ||
      !dataToSubmit.courseTitle ||
      !dataToSubmit.courseCode ||
      !dataToSubmit.assignDate ||
      !dataToSubmit.dueDate
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    console.log(
      "Submitting to:",
      from === "/app/courses/announcements" ? "update" : "create"
    );
    from === "/app/courses/announcements"
      ? postData.mutate({ id: item.id, data: dataToSubmit })
      : postData.mutate(dataToSubmit);
  };

  useEffect(() => {
    if (item) {
      setFormData({
        name: item?.name ?? "",
        description: item?.description ?? "",
        courseTitle: item?.courseTitle ?? "",
        courseCode: item?.courseCode ?? "",
        assignDate: item?.assignDate ?? "",
        dueDate: item?.dueDate ?? "",
        teacherId: item?.teacherId ?? teacherId,
        style: {
          textSize: item?.style?.textSize ?? 12,
          isBold: item?.style?.isBold ?? false,
          isItalic: item?.style?.isItalic ?? false,
          textUnderline: item?.style?.textUnderline ?? false,
          bgColor: item?.style?.bgColor,
          textColor: item?.style?.textColor,
          textAlign: item?.style?.textAlign,
        },
        documents: item?.document ?? "",
        documentId: item?.documentId ?? "",
        filePath: item?.filePath ?? "",
        publish: item?.publish ?? false,
      });

      // Set the file after setting formData
      if (item?.filePath) {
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

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-pink-50 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
          {/* Header */}
          <div className="mb-6 sm:mb-8 lg:mb-10">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-2">
              {from === "/app/courses/announcements"
                ? "Edit Announcement"
                : "Create New Announcement"}
            </h1>
            <p className="text-sm sm:text-base text-gray-600">
              Share important updates and information with your students
            </p>
          </div>

          <form className="space-y-6 sm:space-y-8">
            {/* Announcement Name Section */}
            <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 lg:p-8 border border-gray-200 hover:shadow-xl transition-all duration-300">
              <label
                htmlFor="name"
                className="block text-base sm:text-lg lg:text-xl font-semibold text-gray-800 mb-4"
              >
                Announcement Title
                <span className="text-red-500 ml-1">*</span>
              </label>
              <input
                type="text"
                name="name"
                id="name"
                value={formData?.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
                className="w-full outline-none focus:ring-2 focus:ring-purple-500 border border-gray-300 rounded-xl p-3 sm:p-4 lg:p-5 transition-all duration-200 hover:border-purple-400"
                style={{
                  backgroundColor: formData?.style?.bgColor,
                  color: formData?.style?.textColor,
                  textAlign: formData?.style?.textAlign,
                  fontSize: `${formData?.style?.textSize}px`,
                  fontWeight: formData?.style?.isBold ? "bold" : "normal",
                  fontStyle: formData?.style?.isItalic ? "italic" : "normal",
                  textDecoration: formData?.style?.textUnderline
                    ? "underline"
                    : "none",
                }}
                placeholder="Enter announcement title..."
              />

              {/* Formatting Toolbar */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-4 sm:mt-5 bg-gray-50 p-3 sm:p-4 rounded-xl border border-gray-200">
                {/* Font Size */}
                <div className="flex items-center gap-2">
                  <span className="text-xs sm:text-sm text-gray-600 font-medium">
                    Size:
                  </span>
                  <select
                    value={formData?.style?.textSize}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        style: {
                          ...prev.style,
                          textSize: parseInt(e.target.value),
                        },
                      }))
                    }
                    className="border border-gray-300 rounded-lg p-2 text-xs sm:text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all"
                  >
                    {Array.from({ length: 20 }, (_, i) => {
                      const value = 10 + i * 2;
                      return (
                        <option key={value} value={value}>
                          {value}px
                        </option>
                      );
                    })}
                  </select>
                </div>

                {/* Divider */}
                <div className="h-8 w-px bg-gray-300 hidden sm:block"></div>

                {/* Text Formatting Buttons */}
                <div className="flex items-center gap-1 sm:gap-2">
                  <button
                    type="button"
                    className={`p-2 border rounded-lg transition-all duration-200 hover:scale-105 ${
                      formData?.style?.isBold
                        ? "bg-purple-500 text-white border-purple-500"
                        : "bg-white hover:bg-gray-100 border-gray-300"
                    }`}
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        style: { ...prev.style, isBold: !prev.style.isBold },
                      }))
                    }
                    title="Bold"
                  >
                    <BoldIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </button>
                  <button
                    type="button"
                    className={`p-2 border rounded-lg transition-all duration-200 hover:scale-105 ${
                      formData?.style?.isItalic
                        ? "bg-purple-500 text-white border-purple-500"
                        : "bg-white hover:bg-gray-100 border-gray-300"
                    }`}
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        style: {
                          ...prev.style,
                          isItalic: !prev.style.isItalic,
                        },
                      }))
                    }
                    title="Italic"
                  >
                    <ItalicIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </button>
                  <button
                    type="button"
                    className={`p-2 border rounded-lg transition-all duration-200 hover:scale-105 ${
                      formData?.style?.textUnderline
                        ? "bg-purple-500 text-white border-purple-500"
                        : "bg-white hover:bg-gray-100 border-gray-300"
                    }`}
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        style: {
                          ...prev.style,
                          textUnderline: !prev.style.textUnderline,
                        },
                      }))
                    }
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
                      formData?.style?.textAlign === "left"
                        ? "bg-purple-500 text-white border-purple-500"
                        : "bg-white hover:bg-gray-100 border-gray-300"
                    }`}
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        style: { ...prev.style, textAlign: "left" },
                      }))
                    }
                    title="Align Left"
                  >
                    <Bars3Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </button>
                  <button
                    type="button"
                    className={`p-2 border rounded-lg transition-all duration-200 hover:scale-105 ${
                      formData?.style?.textAlign === "center"
                        ? "bg-purple-500 text-white border-purple-500"
                        : "bg-white hover:bg-gray-100 border-gray-300"
                    }`}
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        style: { ...prev.style, textAlign: "center" },
                      }))
                    }
                    title="Align Center"
                  >
                    <Squares2X2Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </button>
                  <button
                    type="button"
                    className={`p-2 border rounded-lg transition-all duration-200 hover:scale-105 ${
                      formData?.style?.textAlign === "right"
                        ? "bg-purple-500 text-white border-purple-500"
                        : "bg-white hover:bg-gray-100 border-gray-300"
                    }`}
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        style: { ...prev.style, textAlign: "right" },
                      }))
                    }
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
                    accept="video/*,image/*,application/pdf,.doc,.docx"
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

            {/* Announcement Description Section */}
            <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 lg:p-8 border border-gray-200 hover:shadow-xl transition-all duration-300">
              <label
                htmlFor="announcementDescription"
                className="block text-base sm:text-lg lg:text-xl font-semibold text-gray-800 mb-4"
              >
                Announcement Description
              </label>
              <textarea
                name="announcementDescription"
                id="announcementDescription"
                rows={6}
                className="w-full outline-none focus:ring-2 focus:ring-purple-500 border border-gray-300 rounded-xl p-3 sm:p-4 lg:p-5 transition-all duration-200 hover:border-purple-400 resize-none"
                style={{
                  backgroundColor: formData?.style?.bgColor,
                  color: formData?.style?.textColor,
                  textAlign: formData?.style?.textAlign,
                  fontSize: `${formData?.style?.textSize}px`,
                  fontWeight: formData?.style?.isBold ? "bold" : "normal",
                  fontStyle: formData?.style?.isItalic ? "italic" : "normal",
                  textDecoration: formData?.style?.textUnderline
                    ? "underline"
                    : "none",
                }}
                placeholder="Enter announcement description..."
                value={formData?.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
              />

              {/* File Preview */}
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
                  color={formData?.style?.bgColor}
                  onChangeComplete={(color) =>
                    setFormData((prev) => ({
                      ...prev,
                      style: { ...prev.style, bgColor: color.hex },
                    }))
                  }
                />
              </div>
            )}
            {showTextPicker && (
              <div
                ref={pickerRef}
                className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[100] shadow-2xl rounded-lg"
              >
                <ChromePicker
                  color={formData?.style?.textColor}
                  onChangeComplete={(color) =>
                    setFormData((prev) => ({
                      ...prev,
                      style: { ...prev.style, textColor: color.hex },
                    }))
                  }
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
                    required
                    className="w-full focus:outline-none focus:ring-2 focus:ring-purple-500 border border-gray-300 rounded-xl p-3 sm:p-4 transition-all duration-200 hover:border-purple-400"
                    value={formData?.courseTitle}
                    onChange={(e) =>
                      setFormData({ ...formData, courseTitle: e.target.value })
                    }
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
                    required
                    className="w-full focus:outline-none focus:ring-2 focus:ring-purple-500 border border-gray-300 rounded-xl p-3 sm:p-4 transition-all duration-200 hover:border-purple-400"
                    value={formData?.courseCode}
                    onChange={(e) =>
                      setFormData({ ...formData, courseCode: e.target.value })
                    }
                    placeholder="e.g., MATH301"
                  />
                </div>
              </div>
            </div>

            {/* Dates Section */}
            <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 lg:p-8 border border-gray-200 hover:shadow-xl transition-all duration-300">
              <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-800 mb-4 sm:mb-6">
                Schedule
              </h2>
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
                    className="w-full focus:outline-none focus:ring-2 focus:ring-purple-500 border border-gray-300 rounded-xl p-3 sm:p-4 transition-all duration-200 hover:border-purple-400"
                    min={new Date().toISOString().split("T")[0]}
                    value={formData?.assignDate}
                    onChange={(e) => {
                      const selected = e.target.value;
                      setFormData((prev) => {
                        let newDueDate = prev.dueDate;
                        if (newDueDate && newDueDate < selected) {
                          newDueDate = selected;
                        }
                        return {
                          ...prev,
                          assignDate: selected,
                          dueDate: newDueDate,
                        };
                      });
                    }}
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
                    className="w-full focus:outline-none focus:ring-2 focus:ring-purple-500 border border-gray-300 rounded-xl p-3 sm:p-4 transition-all duration-200 hover:border-purple-400 disabled:bg-gray-100 disabled:cursor-not-allowed"
                    min={
                      formData?.assignDate ||
                      new Date().toISOString().split("T")[0]
                    }
                    disabled={!formData?.assignDate}
                    value={formData?.dueDate}
                    onChange={(e) =>
                      setFormData({ ...formData, dueDate: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-2xl z-50 p-4 sm:p-6">
              <div className="max-w-7xl mx-auto flex justify-end items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  className="text-sm sm:text-base lg:text-lg font-semibold border-2 border-purple-600 rounded-xl bg-white text-purple-600 py-2 sm:py-3 px-6 sm:px-10 lg:px-12 cursor-pointer transition-all duration-200 hover:bg-purple-50 hover:scale-105 active:scale-95 shadow-md hover:shadow-lg"
                  onClick={(e) => handleSubmit(e, false)}
                >
                  Save Draft
                </button>
                <button
                  type="button"
                  className="text-sm sm:text-base lg:text-lg font-semibold border-2 border-purple-600 rounded-xl bg-gradient-to-r from-purple-600 to-purple-700 text-white py-2 sm:py-3 px-6 sm:px-10 lg:px-12 cursor-pointer transition-all duration-200 hover:from-purple-700 hover:to-purple-800 hover:scale-105 active:scale-95 shadow-md hover:shadow-lg"
                  onClick={(e) => handleSubmit(e, true)}
                >
                  Publish Now
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default NewAnnouncement;
