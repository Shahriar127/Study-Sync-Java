import Lottie from "lottie-react";
import loadingAnimation from "../src/Animation/Loading Files.json";

const Loading = () => {
  return (
    <div className="w-full h-full flex justify-center items-center">
      <Lottie animationData={loadingAnimation} loop={true} />
    </div>
  );
};

export default Loading;
