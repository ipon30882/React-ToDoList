export default function Task({ item, deleteList }) {
  return (
    <>
      <li key={item.id}>
        📝 {item.task} | 📅 {item.date} |{" "}
        <div className="control">
          <button onClick={() => deleteList(item.id)}> ลบ </button>
        </div>
      </li>
    </>
  );
}
