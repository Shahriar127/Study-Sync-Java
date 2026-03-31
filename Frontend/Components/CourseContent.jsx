import { useLocation, useParams } from "react-router-dom";

const CourseContent = () => {
  const { courseCode } = useParams();
  const location = useLocation();
  const courseTitle = location?.state?.courseTitle ?? "";

  //   const {data:courseContent, isPending, isError} = useQuery({
  //       queryKey:["courseContent", courseCode],
  //       queryFn: ()=>getCourseContent(courseCode),
  //   });

  //   if(isPending)return <Loading />
  //   if(isError)return <Error />

  const courseContent = [
    {
      courseCode,
      courseTitle,
      courseContent:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
    },
  ];

  return (
    <div className="h-full w-full p-10">
      <table className="w-full border border-collapse">
        <thead>
          <tr>
            <th className="border px-4 py-2 text-center whitespace-nowrap">
              COURSE CODE
            </th>
            <th className="border px-4 py-2 text-center whitespace-nowrap">
              COURSE TITLE
            </th>
            <th className="border px-4 py-2 text-center">COURSE CONTENT</th>
          </tr>
        </thead>
        <tbody>
          {courseContent.map((content, index) => (
            <tr key={index}>
              <td className="border px-4 py-2 text-center">
                {content.courseCode}
              </td>
              <td className="border px-4 py-2 text-center whitespace-nowrap">
                {content.courseTitle}
              </td>
              <td className="border px-4 py-2 text-justify">
                {content.courseContent}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CourseContent;
