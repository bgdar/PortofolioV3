import "../scss/contact.scss";

import { generateSubContact, handlePieaceAction } from "./function/contact";
import { dataContact } from "./data/contact";

import { navbarBtnActive } from "./core/components.js";
import bioImg from "../assets/bio.webp";

document.addEventListener("DOMContentLoaded", async function () {
  const navbar = document.querySelector("nav");
  const btnMenuMobile = navbar.querySelector("button#menu-mobile");

  const puzzleCnt = document.querySelector("div.puzzle");
  const bioCnt = document.querySelector("div.bio");
  const imgBio = bioCnt.querySelector("img");

  imgBio.src = bioImg;

  // ---- External Fech data ------------

  // yaelah rupanya gunakna for loop  agar fungsi await bisa berlaku , gak bisa dengan forEach wkwkw
  for (const v of dataContact) {
    await generateSubContact(puzzleCnt, v);
  }

  // sesudah di inisialisasi
  const pieces = document.querySelectorAll(".piece");
  handlePieaceAction(pieces);

  // ------- NAVBAR SECTION
  // gak perlu di contack
  // navThemeBtn.addEventListener("click", () => {
  //   chageBg();
  // });
  navbarBtnActive(btnMenuMobile, navbar);
  // ------- NAVBAR SECTION
});
