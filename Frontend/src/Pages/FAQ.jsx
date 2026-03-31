import { useState } from "react";
import { FaChevronDown, FaChevronUp, FaQuestionCircle } from "react-icons/fa";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What is the role of Redux in this project?",
      answer:
        "Redux helps us manage global state across our application. Instead of passing props through multiple layers, we store shared data like user info or authentication tokens in Redux for easy access anywhere.",
      category: "Frontend",
    },
    {
      question: "Why do we use TanStack Query instead of plain Axios?",
      answer:
        "TanStack Query (React Query) adds smart caching, background refetching, and automatic state management around server data. We still use Axios under the hood for API calls, but TanStack handles the hard parts like loading, error, and cache synchronization.",
      category: "Frontend",
    },
    {
      question: "How is Axios integrated with authentication?",
      answer:
        "Axios is configured with interceptors that automatically attach JWT tokens from Redux or localStorage to every API request, ensuring secure communication with the backend.",
      category: "Security",
    },
    {
      question: "What's the use of React Router DOM here?",
      answer:
        "React Router DOM lets us handle navigation in a single-page app. Instead of reloading pages, it swaps components dynamically based on routes — providing smooth transitions and fast UX.",
      category: "Frontend",
    },
    {
      question: "How does Tailwind CSS fit into our workflow?",
      answer:
        "Tailwind lets us design interfaces directly in JSX using utility classes. It's faster than writing separate CSS files and makes responsive design effortless with prebuilt utilities.",
      category: "Styling",
    },
    {
      question: "Which technologies power the backend of this project?",
      answer:
        "Our backend is built using Java Spring Boot, which provides a robust and scalable foundation for REST APIs and backend logic. We use PostgreSQL as our database for storing structured data efficiently and securely.",
      category: "Backend",
    },
    {
      question: "How is version control managed in this project?",
      answer:
        "We use GitHub for version control and collaboration. Every new feature or fix is developed in a separate branch, reviewed, and merged through pull requests to maintain clean and organized code history.",
      category: "Development",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const getCategoryColor = (category) => {
    const colors = {
      Frontend: "bg-blue-100 text-blue-700",
      Backend: "bg-green-100 text-green-700",
      Security: "bg-red-100 text-red-700",
      Styling: "bg-purple-100 text-purple-700",
      Development: "bg-yellow-100 text-yellow-700",
    };
    return colors[category] || "bg-gray-100 text-gray-700";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-50 py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full mb-4 sm:mb-6 shadow-xl">
            <FaQuestionCircle className="text-white text-3xl sm:text-4xl" />
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-gray-600 max-w-2xl mx-auto px-4">
            Everything you need to know about MBSTU StudySync and how it works
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4 sm:space-y-5">
          {faqs.map((faq, index) => {
            const answerId = `faq-answer-${index}`;
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border-2 ${
                  isOpen ? "border-indigo-500" : "border-transparent"
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="flex items-start justify-between w-full text-left p-4 sm:p-6 lg:p-7 focus:outline-none group"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                >
                  <div className="flex-1 pr-4">
                    <div className="flex items-center gap-2 sm:gap-3 mb-2">
                      <span
                        className={`px-2 sm:px-3 py-1 text-xs sm:text-sm font-semibold rounded-full ${getCategoryColor(
                          faq.category
                        )}`}
                      >
                        {faq.category}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors duration-200">
                      {faq.question}
                    </h3>
                  </div>
                  <div
                    className={`flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full transition-all duration-300 ${
                      isOpen
                        ? "bg-indigo-500 text-white"
                        : "bg-gray-100 text-gray-500 group-hover:bg-indigo-100 group-hover:text-indigo-600"
                    }`}
                  >
                    {isOpen ? (
                      <FaChevronUp className="text-sm sm:text-base" />
                    ) : (
                      <FaChevronDown className="text-sm sm:text-base" />
                    )}
                  </div>
                </button>

                <div
                  id={answerId}
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-[500px]" : "max-h-0"
                  }`}
                  aria-hidden={!isOpen}
                >
                  <div className="px-4 sm:px-6 lg:px-7 pb-4 sm:pb-6 lg:pb-7">
                    <div className="pt-4 sm:pt-5 border-t border-gray-200">
                      <p className="text-sm sm:text-base lg:text-lg text-gray-700 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Section */}
        <div className="mt-12 sm:mt-16 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 lg:p-10 border border-gray-200">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
              Still have questions?
            </h3>
            <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">
              Can't find the answer you're looking for? Please reach out to our
              support team.
            </p>
            <button className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95">
              <FaQuestionCircle className="text-lg sm:text-xl" />
              <span className="text-sm sm:text-base">Contact Support</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
