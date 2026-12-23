// Shared site navigation. Links back to the homepage never carry invite codes.
const main = document.querySelector("main");
const isHome = main.id === "main";
const home = isHome ? "" : "../";
const site =
  isHome && location.protocol === "file:"
    ? "https://famee.app/"
    : isHome
      ? "./"
      : "../";

document.body.id = "top";
main.id = "main";
main.querySelector(":scope > nav")?.remove();
// The home page has its header in the HTML, so it shows with the first paint.
if (!isHome)
  document.body.insertAdjacentHTML(
  "afterbegin",
  `
    <a class="skip" href="#main">Skip to content</a>
    <svg width="0" height="0" class="defs" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <symbol id="face" viewBox="5 6 46 46">
          <g transform="translate(20.25 17.74) rotate(14) translate(-54.5 -49)">
            <rect x="48" y="40" width="13" height="18" rx="6.5" fill="#2b2420" />
            <circle cx="52" cy="45" r="2" fill="#fff" />
            <rect x="69" y="40" width="13" height="18" rx="6.5" fill="#2b2420" />
            <circle cx="73" cy="45" r="2" fill="#fff" />
            <path
              d="M51.5 64 V65 A13.5 13.5 0 0 0 78.5 65 V64"
              fill="none"
              stroke="#5e3a1c"
              stroke-width="3.5"
            />
          </g>
        </symbol>
        <!-- Reicon start -->
        <symbol id="ri-Download" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 1.25C12.4142 1.25 12.75 1.58579 12.75 2V12.9726L14.4306 11.0119C14.7001 10.6974 15.1736 10.661 15.4881 10.9306C15.8026 11.2001 15.839 11.6736 15.5694 11.9881L12.5694 15.4881C12.427 15.6543 12.2189 15.75 12 15.75C11.7811 15.75 11.573 15.6543 11.4306 15.4881L8.43056 11.9881C8.16099 11.6736 8.19741 11.2001 8.51191 10.9306C8.8264 10.661 9.29988 10.6974 9.56944 11.0119L11.25 12.9726V2C11.25 1.58579 11.5858 1.25 12 1.25ZM6.99583 8.25196C7.41003 8.24966 7.74768 8.58357 7.74999 8.99778C7.7523 9.41199 7.41838 9.74964 7.00418 9.75194C5.91068 9.75803 5.1356 9.78643 4.54735 9.89448C3.98054 9.99859 3.65246 10.1658 3.40901 10.4092C3.13225 10.686 2.9518 11.0746 2.85315 11.8083C2.75159 12.5637 2.75 13.5648 2.75 15.0002V16.0002C2.75 17.4356 2.75159 18.4367 2.85315 19.1921C2.9518 19.9259 3.13225 20.3144 3.40901 20.5912C3.68577 20.868 4.07435 21.0484 4.80812 21.1471C5.56347 21.2486 6.56458 21.2502 8 21.2502H16C17.4354 21.2502 18.4365 21.2486 19.1919 21.1471C19.9257 21.0484 20.3142 20.868 20.591 20.5912C20.8678 20.3144 21.0482 19.9259 21.1469 19.1921C21.2484 18.4367 21.25 17.4356 21.25 16.0002V15.0002C21.25 13.5648 21.2484 12.5637 21.1469 11.8083C21.0482 11.0746 20.8678 10.686 20.591 10.4092C20.3475 10.1658 20.0195 9.99859 19.4527 9.89448C18.8644 9.78643 18.0893 9.75803 16.9958 9.75194C16.5816 9.74964 16.2477 9.41199 16.25 8.99778C16.2523 8.58357 16.59 8.24966 17.0042 8.25196C18.0857 8.25799 18.9871 8.28387 19.7236 8.41916C20.4816 8.55839 21.1267 8.82364 21.6517 9.34857C22.2536 9.95048 22.5125 10.7084 22.6335 11.6085C22.75 12.4754 22.75 13.5778 22.75 14.9453V16.0551C22.75 17.4227 22.75 18.525 22.6335 19.392C22.5125 20.2921 22.2536 21.0499 21.6517 21.6519C21.0497 22.2538 20.2919 22.5127 19.3918 22.6337C18.5248 22.7503 17.4225 22.7502 16.0549 22.7502H7.94513C6.57754 22.7502 5.47522 22.7503 4.60825 22.6337C3.70814 22.5127 2.95027 22.2538 2.34835 21.6519C1.74643 21.0499 1.48754 20.2921 1.36652 19.392C1.24996 18.525 1.24998 17.4227 1.25 16.0551V14.9453C1.24998 13.5778 1.24996 12.4754 1.36652 11.6085C1.48754 10.7084 1.74643 9.95048 2.34835 9.34857C2.87328 8.82363 3.51835 8.55839 4.27635 8.41916C5.01291 8.28387 5.9143 8.25798 6.99583 8.25196Z" fill="currentColor"/></symbol>
        <symbol id="ri-Menu" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M20.75 7C20.75 7.41421 20.4142 7.75 20 7.75L4 7.75C3.58579 7.75 3.25 7.41421 3.25 7C3.25 6.58579 3.58579 6.25 4 6.25L20 6.25C20.4142 6.25 20.75 6.58579 20.75 7Z" fill="currentColor"/><path fill-rule="evenodd" clip-rule="evenodd" d="M20.75 12C20.75 12.4142 20.4142 12.75 20 12.75L4 12.75C3.58579 12.75 3.25 12.4142 3.25 12C3.25 11.5858 3.58579 11.25 4 11.25L20 11.25C20.4142 11.25 20.75 11.5858 20.75 12Z" fill="currentColor"/><path fill-rule="evenodd" clip-rule="evenodd" d="M20.75 17C20.75 17.4142 20.4142 17.75 20 17.75L4 17.75C3.58579 17.75 3.25 17.4142 3.25 17C3.25 16.5858 3.58579 16.25 4 16.25L20 16.25C20.4142 16.25 20.75 16.5858 20.75 17Z" fill="currentColor"/></symbol>
        <symbol id="ri-X" viewBox="0 0 24 24"><path d="M18.4697 19.5303C18.7626 19.8232 19.2374 19.8232 19.5303 19.5303C19.8232 19.2374 19.8232 18.7626 19.5303 18.4697L13.0607 12L19.5303 5.53033C19.8232 5.23744 19.8232 4.76256 19.5303 4.46967C19.2374 4.17678 18.7626 4.17678 18.4697 4.46967L12 10.9393L5.53033 4.46967C5.23744 4.17678 4.76256 4.17678 4.46967 4.46967C4.17678 4.76256 4.17678 5.23744 4.46967 5.53033L10.9393 12L4.46967 18.4697C4.17678 18.7626 4.17678 19.2374 4.46967 19.5303C4.76256 19.8232 5.23744 19.8232 5.53033 19.5303L12 13.0607L18.4697 19.5303Z" fill="currentColor"/></symbol>
        <!-- Reicon end -->
      </defs>
    </svg>
    <header class="wrap">
      <a class="brand" href="${home}#top" aria-label="Famee home"
        ><svg aria-hidden="true"><use href="#face" /></svg>famee</a
      >
      <nav id="navigation" aria-label="Site navigation">
        <a href="${home}#features">Features</a>
        <a href="${home}#ember">Meet Ember</a>
        <a href="${home}#questions">FAQ</a>
        <a href="${site}support/">Support</a>
      </nav>
      <a class="download" href="${home}#download"
        >Get Famee <svg aria-hidden="true"><use href="#ri-Download" /></svg
      ></a>
      <button
        class="menu"
        aria-label="Menu"
        aria-expanded="false"
        aria-controls="navigation"
      >
        <svg aria-hidden="true"><use href="#ri-Menu" /></svg>
        <svg aria-hidden="true"><use href="#ri-X" /></svg>
      </button>
    </header>
`,
);
main.insertAdjacentHTML(
  "afterend",
  `
    <footer class="wrap">
      <a class="brand" href="${home}#top" aria-label="Famee home"
        ><svg aria-hidden="true"><use href="#face" /></svg>famee</a
      >
      <nav aria-label="Legal and support">
        <a href="${site}support/">Support</a>
        <a href="${site}privacy/">Privacy</a>
        <a href="${site}terms/">Terms</a>
        <a href="${site}delete-account/">Delete account</a>
      </nav>
    </footer>
`,
);

if (!isHome) {
  const page = location.pathname
    .split("/")
    .filter(Boolean)
    .findLast((part) =>
      [
        "support",
        "terms",
        "privacy",
        "delete-account",
        "claim",
        "invite",
      ].includes(part),
    );
  main.classList.add("info");
  main.dataset.page = page || "";
  for (const a of document.querySelectorAll(
    "body > header nav a, footer nav a",
  )) {
    if (page && a.getAttribute("href") === "../" + page + "/")
      a.setAttribute("aria-current", "page");
  }
  const sections = main.querySelectorAll(":scope > section");
  if (sections.length > 4) {
    const contents = document.createElement("details");
    contents.className = "contents";
    contents.innerHTML = "<summary>On this page</summary><ol></ol>";
    sections.forEach((section, index) => {
      const heading = section.querySelector("h2");
      if (!heading) return;
      section.id ||= "section-" + (index + 1);
      const item = document.createElement("li");
      const anchor = document.createElement("a");
      anchor.textContent = heading.textContent.replace(/^\d+\.\s*/, "");
      anchor.href = "#" + section.id;
      item.append(anchor);
      contents.querySelector("ol").append(item);
    });
    main.querySelector("header").after(contents);
  }
  const stores = main.querySelector(".stores");
  if (stores) {
    stores.insertAdjacentHTML(
      "beforebegin",
      `<svg class="defs" width="0" height="0" aria-hidden="true">
      <defs>
        <symbol id="apple" viewBox="0 0 24 24">
          <path
            fill="currentColor"
            d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"
          />
        </symbol>
        <symbol id="play" viewBox="0 0 24 24">
          <path
            fill="#4285F4"
            d="M3.6 1.8 13.5 12l-9.9 10.2c-.4-.3-.6-.8-.6-1.4V3.2c0-.6.2-1.1.6-1.4Z"
          />
          <path fill="#34A853" d="M3.6 1.8c.4-.3 1-.3 1.6 0l11.6 6.8-3.3 3.4Z" />
          <path
            fill="#FBBC04"
            d="m16.8 8.6 3.5 2c1.1.6 1.1 2.2 0 2.8l-3.5 2-3.3-3.4Z"
          />
          <path fill="#EA4335" d="m13.5 12 3.3 3.4-11.6 6.8c-.6.3-1.2.3-1.6 0Z" />
        </symbol>
      </defs>
    </svg>`,
    );
    for (const a of stores.querySelectorAll("a")) {
      a.querySelector("svg")?.remove();
      const id = a.hostname === "apps.apple.com" ? "apple" : "play";
      a.insertAdjacentHTML(
        "afterbegin",
        '<svg aria-hidden="true"><use href="#' + id + '"/></svg>',
      );
    }
  }
}

const menu = document.querySelector(".menu");
const nav = document.getElementById("navigation");

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
}

menu.addEventListener("click", () => {
  const opening = !nav.classList.contains("open");
  setMenu(opening);
  if (opening) {
    nav.querySelector("a").focus({ preventScroll: true });
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) {
    setMenu(false);
  }
});
document.addEventListener("focusin", (event) => {
  if (event.target !== menu && !nav.contains(event.target)) {
    setMenu(false);
  }
});

document.documentElement.classList.add("interactive");
