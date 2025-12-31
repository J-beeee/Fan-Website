function setupWindow(winSelector, openId, closeId){
  const win = document.querySelector(winSelector);
  const open = document.getElementById(openId);
  const close = document.getElementById(closeId);

  close.addEventListener("click", () => {
    win.classList.add("is-closed");
    open.classList.add("is-active");
  });

  open.addEventListener("click", () => {
    win.classList.remove("is-closed");
    win.classList.remove("is-closed");
    open.classList.remove("is-active");
  });
}

setupWindow(".window-1", "openWin1", "closeWin1");
setupWindow(".window-2", "openWin2", "closeWin2");
setupWindow(".window-3", "openWin3", "closeWin3");
