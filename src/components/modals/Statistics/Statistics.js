import Timer from "../../game/Timer";
import ProgressBar from "../../game/Progress/Progress";
import ModalWrapper from "../ModalWrapper";
import { useGame } from "../../../Context/GameContext";

const Statistics = ({ close, onBack }) => {
  const { gameOver } = useGame();


  return (
    <ModalWrapper close={close} onBack={onBack} className="statistics-modal">
       <h1 className="statistics-heading">Statistics</h1>
         <h2 className="statistics-subheading">Days Progress</h2>
          <ProgressBar />
          {gameOver.gameOver && <Timer />}
   </ModalWrapper>
  );
};

export default Statistics;
