import React, { useLayoutEffect, useRef } from "react";
import "../lifelines/LifelineButtons.css";
import Flip from "./lifelineButtons/Flip";
import Fiftyfifty from "./lifelineButtons/fiftyfifty";
import Doubledip from "./lifelineButtons/Doubledip";

const SMALL_SCREEN =
  "(max-width: 500px), (min-width: 600px) and (max-width: 1366px) and (orientation: portrait)";

const LifelineButtons = () => {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const panel = ref.current;
    const board = document.querySelector(".board");
    if (!panel || !board) return;

    const position = () => {
      if (!window.matchMedia(SMALL_SCREEN).matches) {
        panel.style.top = "";
        panel.style.transform = "";
        return;
      }
      const boardBox = board.getBoundingClientRect();
      const parentBox = panel.offsetParent.getBoundingClientRect();
      panel.style.top = `${boardBox.top + boardBox.height / 2 - parentBox.top}px`;
      panel.style.transform = "translate(-50%, -50%)";
    };

    position();
    const observer = new ResizeObserver(position);
    observer.observe(board);
    window.addEventListener("resize", position);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", position);
    };
  }, []);

  return (
    <div className="lifediv" ref={ref}>
      <Fiftyfifty />
      <Flip />
      <Doubledip />
    </div>
  );
};

export default LifelineButtons;