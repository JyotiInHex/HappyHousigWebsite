import React from "react";
import { useMediaQuery, useWindowSize } from "usehooks-ts";

const useBreakpoint = () => {
  const isMobile = useMediaQuery("(max-width: 767px)");
  const isTablet = useMediaQuery("(min-width: 768px) and (max-width: 1023px)");
  const isComputer = useMediaQuery("(min-width: 1024px)");
  const { width, height } = useWindowSize();

  return { isComputer, isTablet, isMobile, width, height };
};

export default useBreakpoint;
