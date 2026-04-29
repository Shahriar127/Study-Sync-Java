import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { FaCalendarAlt, FaPlus, FaTimes, FaTrash } from "react-icons/fa";
import Error from "../../../Components/Error";
import Loading from "../../../Components/Loading";
import { getEvent, submitEvent } from "../../../Server/Axios/api";

const Calender = () => {
  const createrId = "ce22018";
  const queryClient = useQueryClient();

  const [selectedDate, setSelectedDate] = useState(null);
  const [inputValue, setInputValue] = useState("");
  const [editingEvent, setEditingEvent] = useState(null); // { date, index, title }
  const [showAllEventsModal, setShowAllEventsModal] = useState(false);
  const [allEventsForDate, setAllEventsForDate] = useState([]);

  // Fetch events from backend
  // Expected format: { CreaterId: "ce22018", Events: [{ Date: "2025-11-01", event: ["Event1", "Event2"] }] }
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["event", createrId],
    queryFn: () => getEvent(createrId),
  });

  // Mutation to send add/update events
  const handleEdit = useMutation({
    mutationFn: submitEvent,
    onSuccess: () => {
      alert("Event updated successfully");
      queryClient.invalidateQueries(["event", createrId]);
      // Close modal and reset state after successful update
      setShowAllEventsModal(false);
      setSelectedDate(null);
      setInputValue("");
      setEditingEvent(null);
      setAllEventsForDate([]);
    },
    onError: () => {
      alert("Something went wrong");
    },
  });

  const handleDateClick = (info) => {
    // Get all events for the clicked date
    const dateStr = info.dateStr;
    const existingDateEvents = data?.Events?.find(
      (eventGroup) => eventGroup.Date === dateStr
    );

    const eventsForDate = existingDateEvents?.event
      ? existingDateEvents.event.map((title, index) => ({
          title,
          id: `${dateStr}-${index}`,
        }))
      : [];

    setSelectedDate(dateStr);
    setAllEventsForDate(eventsForDate);
    setShowAllEventsModal(true);
  };

  const handleEventClick = (clickInfo) => {
    // Get all events for the clicked date
    const eventDate = clickInfo.event.startStr;
    const existingDateEvents = data?.Events?.find(
      (eventGroup) => eventGroup.Date === eventDate
    );

    const eventsForDate = existingDateEvents?.event
      ? existingDateEvents.event.map((title, index) => ({
          title,
          id: `${eventDate}-${index}`,
        }))
      : [];

    setSelectedDate(eventDate);
    setAllEventsForDate(eventsForDate);
    setShowAllEventsModal(true);
  };

  const handleSave = () => {
    if (!inputValue.trim()) {
      alert("Event title cannot be empty.");
      return;
    }

    // Find existing events for the selected date
    const existingDateEvents = data?.Events?.find(
      (eventGroup) => eventGroup.Date === selectedDate
    );

    let mergedEvents;

    if (editingEvent !== null) {
      // Editing existing event - replace the event at the specific index
      mergedEvents = existingDateEvents?.event
        ? existingDateEvents.event.map((evt, idx) =>
            idx === editingEvent.index ? inputValue.trim() : evt
          )
        : [inputValue.trim()];
    } else {
      // Adding new event - append to existing events
      mergedEvents = existingDateEvents?.event
        ? [...existingDateEvents.event, inputValue.trim()]
        : [inputValue.trim()];
    }

    // Send data in backend format matching Calender model
    const eventData = {
      createrId: createrId,
      events: mergedEvents,
      date: selectedDate,
    };

    handleEdit.mutate({ createrId, eventData });
  };

  const handleDelete = () => {
    if (editingEvent === null) return;

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this event?"
    );
    if (!confirmDelete) return;

    // Find existing events for the selected date
    const existingDateEvents = data?.Events?.find(
      (eventGroup) => eventGroup.Date === selectedDate
    );

    // Filter out the event at the specific index
    const updatedEvents = existingDateEvents?.event
      ? existingDateEvents.event.filter((_, idx) => idx !== editingEvent.index)
      : [];

    // Send data in backend format matching Calender model
    const eventData = {
      createrId: createrId,
      events: updatedEvents,
      date: selectedDate,
    };

    handleEdit.mutate({ createrId, eventData });
  };

  // Transform backend data to FullCalendar event format
  // Backend sends: { CreaterId, Events: [{ Date, event: [...] }] }
  // Handle undefined/null data gracefully
  const events = [];

  if (data?.Events && Array.isArray(data.Events)) {
    data.Events.forEach((eventGroup) => {
      if (
        eventGroup?.Date &&
        eventGroup?.event &&
        Array.isArray(eventGroup.event)
      ) {
        eventGroup.event.forEach((eventTitle, index) => {
          if (eventTitle) {
            events.push({
              id: `${eventGroup.Date}-${index}`,
              title: eventTitle,
              date: eventGroup.Date,
            });
          }
        });
      }
    });
  }

  // Debug: log all events to see the data format
  console.log("All events:", events);
  console.log(
    "Sample event dates:",
    events.map((e) => e.date)
  );

  // Create a map of dates to event counts for efficient lookup
  const dateEventCountMap = {};
  events.forEach((event) => {
    const dateKey = event.date; // Keep original format from backend
    if (!dateEventCountMap[dateKey]) {
      dateEventCountMap[dateKey] = 0;
    }
    dateEventCountMap[dateKey]++;
  });
  console.log("Date event count map:", dateEventCountMap);

  if (isPending) return <Loading />;
  if (isError) {
    alert(error.message);
    return <Error />;
  }

  return (
    <div className="w-full h-full py-2 sm:py-4 px-2 sm:px-4 lg:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-2 sm:mb-4">
          <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-full mb-1 sm:mb-2 shadow-xl">
            <FaCalendarAlt className="text-white text-lg sm:text-xl" />
          </div>
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-1">
            My Calendar
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 max-w-2xl mx-auto px-2">
            Manage your events and schedule efficiently
          </p>
        </div>

        {/* Calendar Card */}
        <div className="bg-white rounded-lg sm:rounded-xl shadow-xl border border-gray-200 p-2 sm:p-3 lg:p-4">
          <FullCalendar
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
            initialView="dayGridMonth"
            headerToolbar={{
              left: "prev,next",
              center: "title",
              right: "today",
            }}
            events={events}
            dateClick={handleDateClick}
            eventClick={handleEventClick}
            dayCellContent={(arg) => {
              // Use local date to avoid timezone issues
              const year = arg.date.getFullYear();
              const month = String(arg.date.getMonth() + 1).padStart(2, "0");
              const day = String(arg.date.getDate()).padStart(2, "0");
              const localDateStr = `${year}-${month}-${day}`;

              // Try to get event count using local date format
              let eventCount = dateEventCountMap[localDateStr] || 0;

              // If no match, try other common date formats
              if (eventCount === 0) {
                // Try MM/DD/YYYY format
                const alternateFormat = `${month}/${day}/${year}`;
                eventCount = dateEventCountMap[alternateFormat] || 0;
              }

              console.log(
                `Day cell for ${localDateStr}: count = ${eventCount}, map has:`,
                Object.keys(dateEventCountMap)
              );

              return (
                <div className="fc-daygrid-day-frame">
                  <div className="fc-daygrid-day-top">
                    <div className="fc-daygrid-day-number">
                      {arg.dayNumberText}
                    </div>
                  </div>
                  {eventCount > 0 && (
                    <div className="mt-1 text-center">
                      <span className="inline-block px-2 py-0.5 text-xs font-bold text-teal-700 bg-teal-100 rounded-full">
                        {eventCount}{" "}
                        <span className="hidden min-[650px]:inline">
                          {eventCount === 1 ? "event" : "events"}
                        </span>
                      </span>
                    </div>
                  )}
                </div>
              );
            }}
            selectable
            height="auto"
            contentHeight="auto"
            aspectRatio={1.5}
            dayMaxEvents={false}
            eventDisplay="none"
          />
        </div>

        {/* Show All Events Modal */}
        {showAllEventsModal && (
          <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40 backdrop-blur-sm px-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg border-2 border-teal-200 overflow-hidden max-h-[85vh] flex flex-col">
              {/* Modal Header */}
              <div className="bg-gradient-to-r from-teal-500 to-cyan-600 px-6 py-4 flex-shrink-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FaCalendarAlt className="text-white text-xl" />
                    <div>
                      <h2 className="text-lg sm:text-xl font-bold text-white">
                        All Events
                      </h2>
                      <p className="text-teal-50 text-sm mt-1">
                        {selectedDate}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowAllEventsModal(false)}
                    className="text-white hover:text-teal-100 transition-colors"
                  >
                    <FaTimes className="text-xl" />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="overflow-y-auto flex-1 p-6">
                {/* Add New Event Section */}
                <div className="mb-6 p-4 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl border-2 border-teal-200">
                  <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <FaPlus className="text-teal-600" />
                    Add New Event
                  </h3>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      className="flex-1 border-2 border-gray-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 rounded-lg px-3 py-2 text-gray-900 placeholder-gray-400 transition-all outline-none text-sm"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="Enter event title..."
                      onKeyPress={(e) => {
                        if (e.key === "Enter" && inputValue.trim()) {
                          handleSave();
                        }
                      }}
                    />
                    <button
                      onClick={handleSave}
                      disabled={!inputValue.trim()}
                      className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed text-white font-semibold px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 text-sm"
                    >
                      <FaPlus />
                      Add
                    </button>
                  </div>
                  {editingEvent !== null && (
                    <div className="mt-3 flex gap-2">
                      <button
                        onClick={() => {
                          setInputValue("");
                          setEditingEvent(null);
                        }}
                        className="flex-1 inline-flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium px-3 py-2 rounded-lg transition-all text-sm"
                      >
                        <FaTimes />
                        Cancel Edit
                      </button>
                      <button
                        onClick={handleDelete}
                        className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-medium px-3 py-2 rounded-lg shadow-md hover:shadow-lg transition-all text-sm"
                      >
                        <FaTrash />
                        Delete
                      </button>
                    </div>
                  )}
                </div>

                {/* Events List */}
                <h3 className="text-sm font-bold text-gray-700 mb-3">
                  {allEventsForDate.length > 0
                    ? `${allEventsForDate.length} Event${
                        allEventsForDate.length > 1 ? "s" : ""
                      }`
                    : "No events"}
                </h3>
                {allEventsForDate.length > 0 ? (
                  <div className="space-y-3">
                    {allEventsForDate.map((event, index) => {
                      const eventIndex = parseInt(
                        event.id.split("-").slice(-1)[0]
                      );
                      const isEditing =
                        editingEvent?.index === eventIndex &&
                        editingEvent?.date === selectedDate;
                      return (
                        <div
                          key={event.id}
                          className={`group rounded-xl p-4 border-2 cursor-pointer transition-all duration-300 ${
                            isEditing
                              ? "bg-gradient-to-r from-amber-50 to-orange-50 border-amber-400 shadow-lg"
                              : "bg-gradient-to-r from-teal-50 to-cyan-50 hover:from-teal-100 hover:to-cyan-100 border-teal-200 hover:border-teal-400 hover:shadow-lg"
                          }`}
                          onClick={() => {
                            setInputValue(event.title);
                            setEditingEvent({
                              date: selectedDate,
                              index: eventIndex,
                              title: event.title,
                            });
                          }}
                        >
                          <div className="flex items-start gap-3">
                            <div
                              className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center shadow-md ${
                                isEditing
                                  ? "bg-gradient-to-br from-amber-500 to-orange-600"
                                  : "bg-gradient-to-br from-teal-500 to-cyan-600"
                              }`}
                            >
                              <span className="text-white font-bold text-sm">
                                {index + 1}
                              </span>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-gray-900 font-medium text-sm sm:text-base break-words">
                                {event.title}
                              </p>
                              <p
                                className={`text-xs mt-1 ${
                                  isEditing
                                    ? "text-amber-600 font-semibold"
                                    : "text-teal-600 group-hover:text-teal-700"
                                }`}
                              >
                                {isEditing ? "Editing..." : "Click to edit"}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <FaCalendarAlt className="text-gray-300 text-4xl mx-auto mb-3" />
                    <p className="text-gray-500 text-sm font-medium">
                      No events for this date
                    </p>
                    <p className="text-gray-400 text-xs mt-1">
                      Add your first event above
                    </p>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t border-gray-200 flex-shrink-0">
                <button
                  onClick={() => {
                    setShowAllEventsModal(false);
                    setInputValue("");
                    setEditingEvent(null);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white font-semibold px-4 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-95"
                >
                  <FaTimes className="text-base" />
                  <span>Close</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Enhanced Responsive styles for FullCalendar */}
      <style jsx>{`
        /* FullCalendar custom styling */
        :global(.fc) {
          font-family: inherit;
        }

        /* Header styling */
        :global(.fc .fc-toolbar-title) {
          font-size: 1.5rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          background: linear-gradient(135deg, #14b8a6 0%, #06b6d4 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* Button styling */
        :global(.fc .fc-button) {
          background: linear-gradient(
            135deg,
            #14b8a6 0%,
            #06b6d4 100%
          ) !important;
          border: none !important;
          border-radius: 0.75rem !important;
          padding: 0.5rem 1rem !important;
          font-weight: 600 !important;
          font-size: 0.875rem !important;
          box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1) !important;
          transition: all 0.3s ease !important;
        }

        :global(.fc .fc-button:hover) {
          transform: translateY(-2px) !important;
          box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.2) !important;
        }

        :global(.fc .fc-button:active) {
          transform: translateY(0) !important;
        }

        :global(.fc .fc-button-primary:disabled) {
          opacity: 0.5 !important;
          cursor: not-allowed !important;
        }

        /* Day cells */
        :global(.fc .fc-daygrid-day) {
          cursor: pointer !important;
          transition: all 0.2s ease !important;
        }

        :global(.fc .fc-daygrid-day:hover) {
          background-color: #f0fdfa !important;
        }

        :global(.fc .fc-daygrid-day-number) {
          font-size: 0.875rem !important;
          padding: 0.375rem !important;
          color: #374151 !important;
          font-weight: 600 !important;
        }

        :global(.fc .fc-day-today) {
          background-color: #ccfbf1 !important;
        }

        :global(.fc .fc-day-today .fc-daygrid-day-number) {
          color: #0f766e !important;
          font-weight: 700 !important;
        }

        /* Column headers */
        :global(.fc .fc-col-header-cell) {
          background: linear-gradient(
            135deg,
            #f0fdfa 0%,
            #cffafe 100%
          ) !important;
          border-color: #99f6e4 !important;
          font-weight: 700 !important;
          color: #0f766e !important;
          padding: 0.75rem 0.25rem !important;
        }

        :global(.fc .fc-col-header-cell-cushion) {
          padding: 0.5rem !important;
          font-size: 0.875rem !important;
          text-transform: uppercase !important;
          letter-spacing: 0.05em !important;
        }

        /* Events */
        :global(.fc-event) {
          cursor: pointer !important;
          border: none !important;
          background: linear-gradient(
            135deg,
            #14b8a6 0%,
            #06b6d4 100%
          ) !important;
          border-radius: 0.5rem !important;
          padding: 0.25rem 0.5rem !important;
          margin: 0.125rem !important;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1) !important;
          transition: all 0.2s ease !important;
        }

        :global(.fc-event:hover) {
          transform: translateY(-1px) !important;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15) !important;
        }

        :global(.fc-daygrid-event) {
          font-size: 0.8rem !important;
          padding: 0.25rem 0.5rem !important;
          font-weight: 500 !important;
        }

        /* More link - Display only (non-clickable) */
        :global(.fc-daygrid-more-link) {
          cursor: default !important;
          color: #0891b2 !important;
          font-weight: 700 !important;
          text-decoration: none !important;
          padding: 0.25rem 0.5rem !important;
          border-radius: 0.5rem !important;
          font-size: 0.75rem !important;
          background-color: #e0f2fe !important;
          pointer-events: none !important;
        }

        /* Mobile optimizations */
        @media (max-width: 640px) {
          :global(.fc .fc-toolbar-title) {
            font-size: 1.125rem !important;
          }

          :global(.fc .fc-button) {
            padding: 0.375rem 0.75rem !important;
            font-size: 0.75rem !important;
            border-radius: 0.5rem !important;
          }

          :global(.fc .fc-daygrid-day-number) {
            font-size: 0.75rem !important;
            padding: 0.25rem !important;
          }

          :global(.fc .fc-col-header-cell-cushion) {
            padding: 0.25rem !important;
            font-size: 0.7rem !important;
          }

          :global(.fc-daygrid-event) {
            font-size: 0.7rem !important;
            padding: 0.125rem 0.375rem !important;
          }

          :global(.fc-daygrid-more-link) {
            font-size: 0.65rem !important;
            padding: 0.125rem 0.375rem !important;
          }
        }

        /* Tablet optimizations */
        @media (min-width: 641px) and (max-width: 1024px) {
          :global(.fc .fc-toolbar-title) {
            font-size: 1.375rem !important;
          }

          :global(.fc .fc-button) {
            padding: 0.5rem 0.875rem !important;
            font-size: 0.8125rem !important;
          }

          :global(.fc .fc-daygrid-day-number) {
            font-size: 0.8125rem !important;
          }

          :global(.fc-daygrid-event) {
            font-size: 0.75rem !important;
          }
        }

        /* Border improvements */
        :global(.fc-theme-standard td),
        :global(.fc-theme-standard th) {
          border-color: #d1fae5 !important;
        }

        :global(.fc-scrollgrid) {
          border-color: #d1fae5 !important;
          border-radius: 0.75rem !important;
          overflow: hidden !important;
        }
      `}</style>
    </div>
  );
};

export default Calender;
