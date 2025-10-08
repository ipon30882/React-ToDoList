import { useState } from "react";
import Header from "./Components/Header";
import From from "./Components/From";
import List from "./Components/List";
import "./App.css";

function App() {
  const [data, setData] = useState([
    { id: 1, task: "ซักผ้า", date: "2025-09-17" },
    { id: 2, task: "ทำการบ้าน", date: "2025-09-18" },
  ]);

  function deleteList(id) {
    const result = data.filter((list) => list.id !== id);
    setData(result);
  }

  // ✅ ใช้ .map() เพื่อแสดงแต่ละรายการ
  return (
    <div className="app">
      <Header title="Apps" />
      <From data={data} setData={setData} />

      <List data={data} deleteList={deleteList} />
    </div>
  );
}

export default App;
