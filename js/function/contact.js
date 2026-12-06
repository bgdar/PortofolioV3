/*
 * cnt : container yang akan di masukan data
 */
async function getGitHubProfile(ctn, username, dataCur) {
  try {
    const response = await fetch(`https://api.github.com/users/${username}`);
    const data = await response.json();

    //  Buat elemen heading h3 beserta ikonnya
    const h3Title = document.createElement("h3");
    const iconTitle = document.createElement("i");
    iconTitle.className = "ri-github-line";
    h3Title.appendChild(iconTitle);
    h3Title.appendChild(document.createTextNode(dataCur.judul));

    // Buat elemen pembungkus utama (.github-card + class dinamis)
    const githubContainer = document.createElement("div");
    githubContainer.id = `github-${username}`;
    githubContainer.className = `piece github-card ${dataCur.clClass || ""}`; //  Buat elemen gambar avatar (img#gh-avatar)
    const avatarImg = document.createElement("img");
    avatarImg.id = "gh-avatar";
    avatarImg.alt = "Avatar";

    const ghInfoDiv = document.createElement("div");
    ghInfoDiv.className = "gh-info";
    const ghName = document.createElement("h3");
    ghName.id = "gh-name";
    const ghBio = document.createElement("p");
    ghBio.id = "gh-bio";
    const ghLink = document.createElement("a");
    ghLink.id = "gh-link";
    ghLink.target = "_blank";
    ghLink.textContent = "Kunjungi Profil ";
    const iconLink = document.createElement("i");
    iconLink.className = "ri-arrow-right-up-line";
    ghLink.appendChild(iconLink);

    if (response.ok) {
      avatarImg.src = data.avatar_url;
      ghName.textContent = data.name || data.login;
      ghBio.textContent = data.bio || "Tidak ada bio.";
      ghLink.href = data.html_url;
    } else {
      avatarImg.src = "https://via.placeholder.com/80"; // Gambar placeholder jika gagal
      ghName.textContent = "User tidak ditemukan";
      ghBio.textContent = "Gagal memuat bio.";
      ghLink.style.display = "none"; // Sembunyikan link jika user tidak ada
    }

    // Suusun struktur elemen (Append Child)
    ghInfoDiv.appendChild(ghName);
    ghInfoDiv.appendChild(ghBio);
    ghInfoDiv.appendChild(ghLink);

    githubContainer.appendChild(avatarImg);
    githubContainer.appendChild(ghInfoDiv);
    githubContainer.appendChild(h3Title);

    // Masukkan seluruh struktur yang telah dibuat ke dalam DOM (Target: document.body)
    // document.body.appendChild(h3Title);
    ctn.appendChild(githubContainer);
  } catch (error) {
    console.error("Gagal mengambil data GitHub:", error);
  }
}

/*
 * masukin aja send box sama seperti github di pangling bawah
 * YA UNTUK SEKARANg GAK USAH DULU
 */
/*
 * return string
 * data : data looping
 * ctn : conntainer assigment
 */
export async function generateSubContact(cnt, data) {
  if (data.isManual) {
    if (data.clClass === "github-bgdar") {
      await getGitHubProfile(cnt, "bgdar", data);
    } else if (data.clClass === "github-nadhar") {
      await getGitHubProfile(cnt, "muhammadnadhar", data);

      // else if (data.clClass === "message") {
      // sendBox(cnt, data);
      // }
    }
  } else {
    const manual = `
   <div class="piece ${data.clClass}" data-link=${data.link} >
   ${data.some_tag ? data.some_tag : ""}
      <h3><i class="ri-mail-send-line"></i>${data.judul}</h3>
      <p>${data.des}</p>
    </div>
  `;

    // gak pisa pakai innerHTML karena akan mengahpus seleuruh element jika berbeda dengan createElement
    // cnt.innerHTML = manual;
    // Menambahkan elemen baru ke paling bawah kontainer tanpa menghapus isi lama
    cnt.insertAdjacentHTML("beforeend", manual);
  }
}

function openLinkAction(link) {
  fetch(link, {
    method: "GET",
    mode: "no-cors",
  })
    .then(() => {
      window.location.href = link;
    })
    .catch((err) => {
      console.error("eror open windows : ", err);
    });
}

export function handlePieaceAction(pieces) {
  pieces.forEach((v) => {
    const dataLink = v.getAttribute("data-link");

    if (!dataLink) return;

    v.addEventListener("click", () => {
      openLinkAction(dataLink);
    });
  });
}
