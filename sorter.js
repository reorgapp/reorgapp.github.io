// The hero: messy filenames move into folders and take their new names (FLIP animation).
(function () {
  const files = [
    { mess: "download(4).pdf", name: "Electricity_Bill_Mar_2026.pdf", folder: "bills" },
    { mess: "scan_0099.pdf", name: "Phone_Bill_Nov_2026.pdf", folder: "bills" },
    { mess: "IMG_20261222_131500.jpg", name: "Receipt_Dec_2026.jpg", folder: "receipts" },
    { mess: "document_final_v3.pdf", name: "Rental_Agreement_2026.pdf", folder: "contracts" },
    { mess: "IMG-20261201-WA0004.jpg", name: "IMG-20261201-WA0004.jpg", folder: "chats" },
    { mess: "IMG-20261203-WA0011.jpg", name: "IMG-20261203-WA0011.jpg", folder: "chats" },
  ];
  const sorter = document.getElementById("sorter");
  const pile = document.getElementById("pile");
  const label = document.getElementById("pile-label");
  const replay = document.getElementById("replay");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let timer;

  const chips = files.map((f) => {
    const el = document.createElement("span");
    el.className = "file";
    el.textContent = f.mess;
    return { ...f, el };
  });

  function showMess() {
    clearTimeout(timer);
    sorter.classList.remove("sorted");
    label.textContent = "6 files, and no idea what half of them are";
    chips.forEach((c) => {
      c.el.classList.remove("renamed");
      c.el.textContent = c.mess;
      c.el.style.transition = "none";
      c.el.style.transform = "";
      pile.appendChild(c.el);
    });
    replay.textContent = "Organise them";
  }

  function organise() {
    clearTimeout(timer);
    const first = chips.map((c) => c.el.getBoundingClientRect());
    sorter.classList.add("sorted");
    label.textContent = "Sorted. Nothing was moved until you said yes.";
    chips.forEach((c) => {
      c.el.style.transition = "none";
      c.el.style.transform = "";
      sorter.querySelector(`.slot[data-folder="${c.folder}"]`).appendChild(c.el);
    });
    chips.forEach((c, i) => {
      const last = c.el.getBoundingClientRect();
      const dx = first[i].left - last.left;
      const dy = first[i].top - last.top;
      if (reduce) { c.el.textContent = c.name; c.el.classList.toggle("renamed", c.name !== c.mess); return; }
      c.el.style.transform = `translate(${dx}px, ${dy}px)`;
      requestAnimationFrame(() => requestAnimationFrame(() => {
        c.el.style.transition = `transform 0.7s cubic-bezier(.2,.8,.2,1) ${i * 0.12}s`;
        c.el.style.transform = "";
      }));
      setTimeout(() => {
        c.el.textContent = c.name;
        c.el.classList.toggle("renamed", c.name !== c.mess);
      }, 450 + i * 120);
    });
    replay.textContent = "Show the mess again";
  }

  showMess();
  replay.addEventListener("click", () => (sorter.classList.contains("sorted") ? showMess() : organise()));
  timer = setTimeout(organise, reduce ? 0 : 1400);
})();
