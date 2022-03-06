export default function listenForOutsideClicks(listening, setListening, menuRef, setIsOpen) {
  return () => {
    if (listening) return;
    if (!menuRef.current) return;
    setListening(true);
    ['click', 'touchstart'].forEach(() => {
      document.addEventListener('click', function outsideClickListener(evt) {
        if (!menuRef.current) return document.removeEventListener('click', outsideClickListener); 
        if (menuRef.current.contains(evt.target)) return;
        if (evt.target.classList[0] === 'list-choice') return;
        setIsOpen(false);
      });
    });
  }
}