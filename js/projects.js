import "../scss/projects.scss";
import { chageBg, navbarBtnActive } from "./core/components.js";
import {
  addProjects,
  cntTechRotate,
  mainCntPerspektive3D,
  resetPerspektive3D,
} from "./function/project.js";
import {
  projectBot,
  projectGui,
  projectGame,
  projectWebs,
  projectTerminal,
  ProjectEngine,
} from "./data/project.js";
import {
  ClassNonActiveClass,
  ClassProjeckCardTech,
} from "./constan/projects.js";

// function yg akan di pindahkan nantik

// global Variable
const speedRotation = 5;
let isMainCntScroll = false; // menandakan jika masih dalam kondisi scroll di <main>
let touchStartYDp = 0;
let is3DOn = false;
const desktopQuery = window.matchMedia("(min-width: 1000px)");
let IsDesktop = desktopQuery.matches;
desktopQuery.addEventListener("change", (e) => (IsDesktop = e.matches));
// const isDesktop = windowsWidth >= 768;

// Catatan: Jika scroll dipasang di tingkat halaman, gunakan window bukan document.body
window.addEventListener("scroll", () => {
  const techContainers = document.querySelectorAll(`.${ClassProjeckCardTech}`);

  cntTechRotate(techContainers, window.scrollY, speedRotation);
});

document.addEventListener("DOMContentLoaded", () => {
  const main = document.querySelector("main");
  const overlay = document.querySelector("div.overlayBgPopup");

  const web = main.querySelector("#web");
  const bots = main.querySelector("#bot");
  const terminal = main.querySelector("#terminal");
  const engine = main.querySelector("#engine");
  const game = main.querySelector("#game");
  const gui = main.querySelector("#gui");

  const gridWeb = web.querySelector(".projects__grid");
  const gridBot = bots.querySelector(".projects__grid");
  const gridTerminal = terminal.querySelector(".projects__grid");
  const gridEngine = engine.querySelector(".projects__grid");
  const gridGame = game.querySelector(".projects__grid");
  const gridGui = gui.querySelector(".projects__grid");

  const navbar = document.querySelector("nav");
  const navThemeBtn = navbar.querySelector("li#theme button");
  const btnMenuMobile = navbar.querySelector("button#menu-mobile");

  // ------ PROJEK
  addProjects(projectGame, gridGame);
  addProjects(projectWebs, gridWeb);
  addProjects(projectBot, gridBot);
  addProjects(projectTerminal, gridTerminal);
  addProjects(ProjectEngine, gridEngine);
  addProjects(projectGui, gridGui);

  // element dengan harapa sudah di tambah
  const techContainers = document.querySelectorAll(`.${ClassProjeckCardTech}`);
  const subElmCardDes = main.querySelectorAll(".project-card__des");
  const subElmCard = main.querySelectorAll(".project-card");

  // section project detail
  const detailProject = document.body.querySelector("div.detail-project");
  const img = detailProject.querySelector("img");
  const heading = detailProject.querySelector("h3");
  const description = detailProject.querySelector("p#description");
  const closeBtn = detailProject.querySelector("button.close");
  const cardprojects = main.querySelectorAll("div.project-card");
  // section project detail

  // --------- Inner function
  const clearDetail = () => {
    setTimeout(() => {
      if (detailProject.classList.contains("active")) return; // dibuka lagi, jangan dihapus
      heading.textContent = "";
      img.removeAttribute("src");
      description.textContent = "";
    }, 300);
  };

  const closeAll = () => {
    menuPopup?.classList.remove("active");
    detailProject.classList.remove("active");
    overlay.classList.remove("active");
    clearDetail();
  };

  const updateCircleMode = (isOn) =>
    techContainers.forEach((c) =>
      c.classList.toggle(ClassNonActiveClass, !isOn),
    );
  // --------- Inner function

  // -------- MENU
  const menuBtn = navbar.querySelector("#menu-btn");
  const menuPopup = document.querySelector("#menu-popup");

  overlay.addEventListener("click", closeAll);
  closeBtn.addEventListener("click", closeAll);
  document.addEventListener("keydown", (e) => e.key === "Escape" && closeAll());

  menuBtn?.addEventListener("click", () => {
    const wasOpen = menuPopup.classList.contains("active");
    closeAll();
    if (!wasOpen) {
      menuPopup.classList.add("active");
      overlay.classList.add("active");
    }
  });

  const toggle3d = menuPopup?.querySelector("#toggle-3d");
  let ticking = false;

  // // Logika Pengaturan di Dalam #menu-popup
  if (menuPopup) {
    //   // const updateCircleMode = (isCircleOn) => {
    //   //   if (techContainers.length > 0) {
    //   //     techContainers.forEach((container) => {
    //   //       container.classList.toggle(ClassNonActiveClass, !isCircleOn);
    //   //     });
    //   //   }
    //   };
    //
    //   const getMenuValues = () => {
    //     return {
    //       section: menuPopup.querySelector("#pilih-section")?.value,
    //       circleMode: menuPopup.querySelector("#toggle-circle")?.checked,
    //       desktop3dMode: menuPopup.querySelector("#toggle-3d")?.checked,
    //     };
    //   };
    //
    //   // Sinkronisasi awal (perbaikan variabel initialValues)
    //   const initialValues = getMenuValues();
    //   console.log("Status Awal Menu:", initialValues);
    //   updateCircleMode(initialValues.circleMode);
    //
    //   // Event saat pengaturan diubah
    //   menuPopup.addEventListener("change", (event) => {
    //     const target = event.target;
    //
    //     if (target.id === "pilih-section") {
    //       const selectedOption = target.options[target.selectedIndex];
    //       const groupName = selectedOption.parentElement.label;
    //       console.log(`Section dipilih: ${target.value} (Grup: ${groupName})`);
    //
    //       //  Otomatis scroll jika value diawali tanda '#' (contoh: #web, #bot)
    //       if (target.value.startsWith("#")) {
    //         const targetElement = document.querySelector(target.value);
    //         if (targetElement) {
    //           targetElement.scrollIntoView({ behavior: "smooth" });
    //           // menuPopup.classList.remove("active");
    //           // overlay.classList.remove("active");
    //           closeAll();
    //         }
    //       }
    //     }
    //
    //     if (target.id === "toggle-circle") {
    //       const status = target.checked ? "ON" : "OFF";
    //       console.log(`Mode Animasi Bulat: ${status}`);
    //       updateCircleMode(target.checked);
    //     }
    //
    //     if (target.id === "toggle-3d") {
    //       const status = target.checked ? "ON" : "OFF";
    //       console.log(`Sakelar Desktop 3D: ${status}`);
    //       if (typeof main !== "undefined" && main) {
    //         main.classList.toggle("dark-theme", target.checked);
    //       }
    //     }
    //   });

    updateCircleMode(
      menuPopup.querySelector("#toggle-circle")?.checked ?? true,
    );

    menuPopup.addEventListener("change", (e) => {
      const t = e.target;

      if (t.id === "pilih-section" && t.value.startsWith("#")) {
        const el = document.querySelector(t.value);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
          closeAll();
        }
      }
      if (t.id === "toggle-circle") updateCircleMode(t.checked);

      if (t.id === "toggle-3d") {
        is3DOn = t.checked;
        main.classList.toggle("mode-3d", is3DOn);
        // TODO: reset style bawaan mainCntPerspektive3D saat OFF
      }
    });
  }
  // -------- MENU

  // ------- NAVBAR SECTION
  navThemeBtn.addEventListener("click", () => {
    chageBg();
  });
  navbarBtnActive(btnMenuMobile, navbar);
  // ------- NAVBAR SECTION

  // Event untuk membuka card (Looping hanya untuk trigger buka)
  // cardprojects.forEach((card) => {
  //   card.addEventListener("click", () => {
  //     detailProject.classList.add("active");
  //     overlay.classList.add("active");
  //
  //     const projectName = card.querySelector("p.project-card__name");
  //     const projectCard = card.querySelector(`div.${ClassProjeckCardTech}`);
  //
  //     heading.textContent = projectName ? projectName.textContent : "";
  //     img.src = projectCard ? (projectCard.getAttribute("img-path") ?? "") : "";
  //     description.textContent = projectCard
  //       ? (projectCard.getAttribute("data-des") ?? "")
  //       : "";
  //   });
  // });
  cardprojects.forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("a, button")) return; // jangan buka detail dari tombol repo/live

      closeAll(); // pastikan menu tertutup

      const projectName = card.querySelector("p.project-card__name");
      const tech = card.querySelector(`div.${ClassProjeckCardTech}`);

      heading.textContent = projectName?.textContent ?? "";
      description.textContent = tech?.getAttribute("data-des") ?? "";
      const path = tech?.getAttribute("img-path");
      path ? img.setAttribute("src", path) : img.removeAttribute("src");

      detailProject.classList.add("active");
      overlay.classList.add("active");
    });
  });

  //Event untuk menutup card (Ditaruh di LUAR loop agar lebih bersih dan hemat memori)
  // const closeCard = () => {
  //   detailProject.classList.remove("active");
  //   overlay.classList.remove("active");
  //
  //   // hapus konten setelah transisi selesai agar tidak terlihat patah
  //   setTimeout(() => {
  //     heading.textContent = "";
  //     img.src = "";
  //     description.textContent = "";
  //   }, 300);
  // };
  //
  // closeBtn.addEventListener("click", closeCard);
  // overlay.addEventListener("click", closeCard); // K

  // evek overlay pada main
  // untuk sekarang khusus Desktop , karena HP ada poblem scroll dan banyak makan performance
  // main.addEventListener("scroll", () => {
  //   isMainCntScroll = main.scrollTop >= 10;
  //
  //   if (!isMainCntScroll) {
  //     // matiin samapi keluar ke atas kembali
  //     document.body.style.overflow = "hidden";
  //   }
  //
  //   if (IsDesktop) {
  //     cntTechRotate(techContainers, main.scrollTop, speedRotation);
  //
  //     mainCntPerspektive3D(main, subElmCard, subElmCardDes);
  //   }
  // });

  const set3D = (on) => {
    is3DOn = on && IsDesktop;
    main.classList.toggle("mode-3d", is3DOn);
    if (is3DOn) mainCntPerspektive3D(main, subElmCard, subElmCardDes);
    else resetPerspektive3D(main, subElmCard, subElmCardDes);
  };

  // di handler "change":
  // if (t.id === "toggle-3d") set3D(t.checked);

  // 3D hanya untuk desktop; ikuti perubahan ukuran layar

  if (toggle3d) {
    toggle3d.disabled = !IsDesktop;
    set3D(toggle3d.checked);

    desktopQuery.addEventListener("change", (e) => {
      IsDesktop = e.matches;
      toggle3d.disabled = !IsDesktop;
      set3D(toggle3d.checked);
    });
  }

  // scroll main (ringan dengan rAF)
  main.addEventListener("scroll", () => {
    isMainCntScroll = main.scrollTop >= 10;
    if (!isMainCntScroll) document.body.style.overflow = "hidden";
    if (!IsDesktop || ticking) return;

    ticking = true;

    requestAnimationFrame(() => {
      cntTechRotate(techContainers, main.scrollTop, speedRotation);
      if (is3DOn) mainCntPerspektive3D(main, subElmCard, subElmCardDes);
      ticking = false;
    });
  });
});

// Solusi agar bisa keluar ke atas kembali: deteksi scroll ke atas
window.addEventListener("wheel", (e) => {
  // Jika sedang terkunci dan pengguna scroll ke atas (deltaY negatif)
  if (document.body.style.overflow === "hidden" && e.deltaY < 0) {
    if (!isMainCntScroll) {
      document.body.style.overflow = "auto";
    }
  }
});

// Solusi untuk pengguna HP (Touchscreen)
window.addEventListener("touchstart", (e) => {
  touchStartYDp = e.touches[0].clientY;
});

window.addEventListener("touchmove", (e) => {
  let touchMoveYDp = e.touches[0].clientY;
  // Jika swipe ke bawah (artinya mau scroll ke atas)
  if (
    document.body.style.overflow === "hidden" &&
    touchMoveYDp > touchStartYDp
  ) {
    if (!isMainCntScroll) {
      document.body.style.overflow = "auto";
    }
  }
});
