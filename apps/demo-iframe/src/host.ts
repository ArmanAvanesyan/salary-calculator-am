const iframe = document.getElementById("salary-frame") as HTMLIFrameElement;
const parentOrigin = window.location.origin;
iframe.src = `/child.html?parents=${encodeURIComponent(parentOrigin)}`;
