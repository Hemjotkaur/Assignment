import "./App.css";
import Data from "./Components/Data";
import Evaluation from "./Components/Evaluation";
import Guidelines from "./Components/Guidelines";
import Objective from "./Components/Objective";
import Submission from "./Components/Submission";

function App() {
  return (
    <>
      <Objective />
      <Guidelines />
      <Data />
      <Evaluation />
      <Submission />
    </>
  );
}

export default App;
