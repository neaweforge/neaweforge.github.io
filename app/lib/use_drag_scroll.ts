import { useEffect, type RefObject } from "react";

// Neden: yalnızca fare için; dokunma ve kalem zaten kendiliğinden kaydırır. İşaretçi ancak
// birkaç piksel hareketten sonra yakalanır, yoksa düz tıklama kareye ulaşmaz.
// bkz. NFDS neaweforgecom/nfsite_architecture.md → OYUN VİTRİNİ — EKRAN GÖRÜNTÜSÜ GALERİSİ
export function useDragScroll<T extends HTMLElement>(ref: RefObject<T | null>): void {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const DRAG_THRESHOLD = 4;
    let pending = false;
    let dragging = false;
    let startX = 0;
    let startScrollLeft = 0;
    let pointerId = -1;

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pending = true;
      dragging = false;
      startX = e.clientX;
      startScrollLeft = el.scrollLeft;
      pointerId = e.pointerId;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!pending) return;
      if (!dragging) {
        if (Math.abs(e.clientX - startX) < DRAG_THRESHOLD) return;
        dragging = true;
        el.setPointerCapture(pointerId);
        el.classList.add("is_dragging");
      }
      el.scrollLeft = startScrollLeft - (e.clientX - startX);
    };

    const endDrag = (e: PointerEvent) => {
      pending = false;
      if (!dragging) return;
      dragging = false;
      el.classList.remove("is_dragging");
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
    };

    // Kısıt: tarayıcının kendi görsel sürüklemesi hareketi çalar.
    const onDragStart = (e: DragEvent) => e.preventDefault();

    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", endDrag);
    el.addEventListener("pointercancel", endDrag);
    el.addEventListener("dragstart", onDragStart);

    return () => {
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", endDrag);
      el.removeEventListener("pointercancel", endDrag);
      el.removeEventListener("dragstart", onDragStart);
    };
  }, [ref]);
}
