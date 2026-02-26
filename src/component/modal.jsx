export default function Modal({ show, close }) {
  if (!show) return null;

  return (
    <div
      id="modal"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{ background: "#fff", padding: "2rem" }}>
        <h2>Important Action</h2>
        <button onClick={close}>Close</button>
      </div>
    </div>
  );
}
