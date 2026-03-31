import Lottie from "lottie-react";
import Error404 from "../public/Animation/Error 404.json";

const Error = () => {
  return (
    <div className="h-full w-full flex justify-center items-center">
      <Lottie animationData={Error404} />
    </div>
  );
};

export default Error;
