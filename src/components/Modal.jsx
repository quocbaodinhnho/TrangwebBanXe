import { useEffect, useRef } from "react";
import { X } from "lucide-react";
export default function Modal({
  label,
  children,
  close,
  styleName = "",
  onKeyDown,
}) {
  const node = useRef();
  useEffect(() => {
    const dialog = node.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={node}
      aria-label={label}
      className={styleName}
      onKeyDown={onKeyDown}
      onCancel={(e) => {
        e.stopPropagation();
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === node.current) {
          const b = node.current.getBoundingClientRect();
          if (
            e.clientX < b.left ||
            e.clientX > b.right ||
            e.clientY < b.top ||
            e.clientY > b.bottom
          )
            close();
        }
      }}
    >
      <button aria-label="Đóng" className="close" onClick={close}>
        <X />
      </button>
      {children}
    </dialog>
  );
}
