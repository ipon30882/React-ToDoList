import "./From.css";
import { useState } from "react";

function From(props) {
  const [task, settask] = useState("");
  const [date, setdate] = useState("");

  const { data, setData } = props;

  function Savedata(e) {
    e.preventDefault();
    const User = {
      id: data.length + 1,
      task: task,
      date: date,
    };
    console.log(User);
    setData([...data, User]);
    settask("");
    settask("");
  }

  return (
    <section className="container">
      <form onSubmit={Savedata}>
        <input
          type="task"
          value={task}
          onChange={(e) => settask(e.target.value)}
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setdate(e.target.value)}
        />
        <button type="submit" className="btnsave" disabled={task.trim() === ""}>
          {" "}
          Done{" "}
        </button>
      </form>
    </section>
  );
}
export default From;
