import { useWindowDimensions } from "react-native";

export const useScreenDimensions = () => {
  const { width, height } = useWindowDimensions();

  const isSmall = width < 390 || height < 820;

  const logoWidth = width * 0.1;
  const logoHeight = height * 0.1;
  return {
    width,
    height,
    isSmall,
    logoWidth,
    logoHeight,
  };
};