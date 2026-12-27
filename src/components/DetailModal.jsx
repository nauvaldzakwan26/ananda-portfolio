import { useEffect, useRef } from "react";

export default function DetailModal({ item, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    ref.current.showModal(); // the Esc key works automatically
  }, []);

  return (
    <dialog
      ref={ref}
      className="modal"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      <div className="modal-body">
        <button className="chip" onClick={() => ref.current.close()}>Close</button>
        <h3>{item.title}</h3>
        <p>{item.role}, {item.date}</p>
        <p>{item.description}</p>
        {item.images.map((src) => (
          <img key={src} src={src} alt={item.title} />
        ))}
      </div>
    </dialog>
  );
}