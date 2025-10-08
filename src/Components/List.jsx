import { useState } from "react";
import Task from "./Task";
import "./List.css";

function List({ data, deleteList }) {
  const [show, setShow] = useState(true);

  //const doneCount = data.filter(item =>  item.completed).length;
  //const notDoneCount = data.filter(item => !item.completed).length;

  return (
    <div>
      <h1>
        {" "}
        List Component เสร็จแล้ว{
          data.filter((item) => item.completed).length
        }{" "}
        ยังไม่เสร็จ {data.filter((item) => !item.completed).length}{" "}
      </h1>

      <button onClick={() => setShow(!show)}> สลับ </button>

      <ul>
        {show &&
          data.map((item) => (
            <Task key={item.id} item={item} deleteList={deleteList} />
          ))}
      </ul>
    </div>
  );
}
export default List;
