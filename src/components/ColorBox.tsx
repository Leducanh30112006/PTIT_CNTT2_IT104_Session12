function ColorBox() {
  return (
    <div style={{ display: "flex", flexDirection: "row" }}>
      <div style={{ backgroundColor: "red", width: "200px", height: "200px" }}>
        Box
      </div>
      <div style={{ backgroundColor: "blue", width: "200px", height: "200px" }}>
        Box
      </div>
      <div
        style={{ backgroundColor: "green", width: "200px", height: "200px" }}
      >
        Box
      </div>
    </div>
  );
}

export default ColorBox;
