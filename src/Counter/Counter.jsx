import View from "./ui/View";
import Actions from "./ui/Actions";

export default function Counter() {
  return (
    <div
      style={{
        border: "1px solid black",
        display: "block",
        width: "50%",
        margin: "20px",
        padding: "10px",
      }}
    >
      <View />
      <Actions />
    </div>
  );
}
