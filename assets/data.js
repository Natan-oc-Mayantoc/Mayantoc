/* ==================================================================
   MAYANTOC — DATA
   ================================================================== */

/* ---- Helper: gumagawa ng barangay object mula sa shorthand ----
   Format ng bawat row: [position, imagePath, name]
   ------------------------------------------------------------------ */
function makeBrgy(name, opts) {
  return {
    name: name,
    image: opts.image || "",
    logo: opts.logo || "",
    description: opts.description || "",
    history: opts.history || "",
    officials: (opts.officials || []).map(function (row) {
      return { position: row[0] || "", img: row[1] || "", name: row[2] || "" };
    }),
    skOfficials: (opts.sk || []).map(function (row) {
      return { position: row[0] || "", img: row[1] || "", name: row[2] || "" };
    }),
    contact: opts.contact || { address: "", phone: "", email: "", hours: "" }
  };
}

window.MAY = window.MAY || {};

window.MAY.DATA = {

  // ============================================================
  // BARANGAYS
  // ============================================================
  barangays: [
    makeBrgy("Ambalingit", {
      image: "assets/icon1.jpg",
      logo:  "assets/icon1.jpg",
      description: "",
      history: "",
      officials: [
        ["Punong Barangay",    "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Secretary", "assets/icon1.jpg", ""],
        ["Barangay Treasurer", "assets/icon1.jpg", ""]
      ],
      sk: [
        ["SK Chairperson", "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""]
      ],
      contact: { address: "", phone: "", email: "", hours: "" }
    }),

    makeBrgy("Baybayaoas", {
      image: "assets/icon1.jpg",
      logo:  "assets/icon1.jpg",
      description: "",
      history: "",
      officials: [
        ["Punong Barangay",    "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Secretary", "assets/icon1.jpg", ""],
        ["Barangay Treasurer", "assets/icon1.jpg", ""]
      ],
      sk: [
        ["SK Chairperson", "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""]
      ],
      contact: { address: "", phone: "", email: "", hours: "" }
    }),

    makeBrgy("Bigbiga", {
      image: "assets/icon1.jpg",
      logo:  "assets/icon1.jpg",
      description: "",
      history: "",
      officials: [
        ["Punong Barangay",    "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Secretary", "assets/icon1.jpg", ""],
        ["Barangay Treasurer", "assets/icon1.jpg", ""]
      ],
      sk: [
        ["SK Chairperson", "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""]
      ],
      contact: { address: "", phone: "", email: "", hours: "" }
    }),

    makeBrgy("Binbinaca", {
      image: "assets/icon1.jpg",
      logo:  "assets/icon1.jpg",
      description: "",
      history: "",
      officials: [
        ["Punong Barangay",    "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Secretary", "assets/icon1.jpg", ""],
        ["Barangay Treasurer", "assets/icon1.jpg", ""]
      ],
      sk: [
        ["SK Chairperson", "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""]
      ],
      contact: { address: "", phone: "", email: "", hours: "" }
    }),

    makeBrgy("Calabtangan", {
      image: "assets/icon1.jpg",
      logo:  "assets/icon1.jpg",
      description: "",
      history: "",
      officials: [
        ["Punong Barangay",    "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Secretary", "assets/icon1.jpg", ""],
        ["Barangay Treasurer", "assets/icon1.jpg", ""]
      ],
      sk: [
        ["SK Chairperson", "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""]
      ],
      contact: { address: "", phone: "", email: "", hours: "" }
    }),

    makeBrgy("Caocaoayan", {
      image: "assets/icon1.jpg",
      logo:  "assets/icon1.jpg",
      description: "",
      history: "",
      officials: [
        ["Punong Barangay",    "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Secretary", "assets/icon1.jpg", ""],
        ["Barangay Treasurer", "assets/icon1.jpg", ""]
      ],
      sk: [
        ["SK Chairperson", "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""]
      ],
      contact: { address: "", phone: "", email: "", hours: "" }
    }),

    makeBrgy("Carabaoan", {
      image: "assets/icon1.jpg",
      logo:  "assets/icon1.jpg",
      description: "",
      history: "",
      officials: [
        ["Punong Barangay",    "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Secretary", "assets/icon1.jpg", ""],
        ["Barangay Treasurer", "assets/icon1.jpg", ""]
      ],
      sk: [
        ["SK Chairperson", "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""]
      ],
      contact: { address: "", phone: "", email: "", hours: "" }
    }),

    makeBrgy("Cubcub", {
      image: "assets/icon1.jpg",
      logo:  "assets/icon1.jpg",
      description: "",
      history: "",
      officials: [
        ["Punong Barangay",    "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Secretary", "assets/icon1.jpg", ""],
        ["Barangay Treasurer", "assets/icon1.jpg", ""]
      ],
      sk: [
        ["SK Chairperson", "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""]
      ],
      contact: { address: "", phone: "", email: "", hours: "" }
    }),

    makeBrgy("Gayonggayong", {
      image: "assets/icon1.jpg",
      logo:  "assets/icon1.jpg",
      description: "",
      history: "",
      officials: [
        ["Punong Barangay",    "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Secretary", "assets/icon1.jpg", ""],
        ["Barangay Treasurer", "assets/icon1.jpg", ""]
      ],
      sk: [
        ["SK Chairperson", "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""]
      ],
      contact: { address: "", phone: "", email: "", hours: "" }
    }),

    makeBrgy("Gossood", {
      image: "assets/icon1.jpg",
      logo:  "assets/icon1.jpg",
      description: "",
      history: "",
      officials: [
        ["Punong Barangay",    "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Secretary", "assets/icon1.jpg", ""],
        ["Barangay Treasurer", "assets/icon1.jpg", ""]
      ],
      sk: [
        ["SK Chairperson", "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""]
      ],
      contact: { address: "", phone: "", email: "", hours: "" }
    }),

    makeBrgy("Labney", {
      image: "assets/icon1.jpg",
      logo:  "assets/icon1.jpg",
      description: "",
      history: "",
      officials: [
        ["Punong Barangay",    "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Secretary", "assets/icon1.jpg", ""],
        ["Barangay Treasurer", "assets/icon1.jpg", ""]
      ],
      sk: [
        ["SK Chairperson", "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""]
      ],
      contact: { address: "", phone: "", email: "", hours: "" }
    }),

    makeBrgy("Mamonit", {
      image: "assets/icon1.jpg",
      logo:  "assets/icon1.jpg",
      description: "",
      history: "",
      officials: [
        ["Punong Barangay",    "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Secretary", "assets/icon1.jpg", ""],
        ["Barangay Treasurer", "assets/icon1.jpg", ""]
      ],
      sk: [
        ["SK Chairperson", "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""]
      ],
      contact: { address: "", phone: "", email: "", hours: "" }
    }),

    makeBrgy("Maniniog", {
      image: "assets/icon1.jpg",
      logo:  "assets/icon1.jpg",
      description: "",
      history: "",
      officials: [
        ["Punong Barangay",    "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Secretary", "assets/icon1.jpg", ""],
        ["Barangay Treasurer", "assets/icon1.jpg", ""]
      ],
      sk: [
        ["SK Chairperson", "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""]
      ],
      contact: { address: "", phone: "", email: "", hours: "" }
    }),

    makeBrgy("Mapandan", {
      image: "assets/icon1.jpg",
      logo:  "assets/icon1.jpg",
      description: "",
      history: "",
      officials: [
        ["Punong Barangay",    "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Secretary", "assets/icon1.jpg", ""],
        ["Barangay Treasurer", "assets/icon1.jpg", ""]
      ],
      sk: [
        ["SK Chairperson", "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""]
      ],
      contact: { address: "", phone: "", email: "", hours: "" }
    }),

    makeBrgy("Melecio Manganaan", {
      image: "assets/icon1.jpg",
      logo:  "assets/icon1.jpg",
      description: "",
      history: "",
      officials: [
        ["Punong Barangay",    "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Secretary", "assets/icon1.jpg", ""],
        ["Barangay Treasurer", "assets/icon1.jpg", ""]
      ],
      sk: [
        ["SK Chairperson", "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""]
      ],
      contact: { address: "", phone: "", email: "", hours: "" }
    }),

    makeBrgy("Nambalan", {
      image: "assets/icon1.jpg",
      logo:  "assets/icon1.jpg",
      description: "",
      history: "",
      officials: [
        ["Punong Barangay",    "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Secretary", "assets/icon1.jpg", ""],
        ["Barangay Treasurer", "assets/icon1.jpg", ""]
      ],
      sk: [
        ["SK Chairperson", "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""]
      ],
      contact: { address: "", phone: "", email: "", hours: "" }
    }),

    makeBrgy("Pedro L. Quines", {
      image: "assets/icon1.jpg",
      logo:  "assets/icon1.jpg",
      description: "",
      history: "",
      officials: [
        ["Punong Barangay",    "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Secretary", "assets/icon1.jpg", ""],
        ["Barangay Treasurer", "assets/icon1.jpg", ""]
      ],
      sk: [
        ["SK Chairperson", "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""]
      ],
      contact: { address: "", phone: "", email: "", hours: "" }
    }),

    makeBrgy("Pitombayog", {
      image: "assets/icon1.jpg",
      logo:  "assets/icon1.jpg",
      description: "",
      history: "",
      officials: [
        ["Punong Barangay",    "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Secretary", "assets/icon1.jpg", ""],
        ["Barangay Treasurer", "assets/icon1.jpg", ""]
      ],
      sk: [
        ["SK Chairperson", "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""]
      ],
      contact: { address: "", phone: "", email: "", hours: "" }
    }),

    makeBrgy("Poblacion Norte", {
      image: "assets/icon1.jpg",
      logo:  "assets/icon1.jpg",
      description: "",
      history: "",
      officials: [
        ["Punong Barangay",    "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Secretary", "assets/icon1.jpg", ""],
        ["Barangay Treasurer", "assets/icon1.jpg", ""]
      ],
      sk: [
        ["SK Chairperson", "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""]
      ],
      contact: { address: "", phone: "", email: "", hours: "" }
    }),

    makeBrgy("Poblacion Sur", {
      image: "assets/icon1.jpg",
      logo:  "assets/icon1.jpg",
      description: "",
      history: "",
      officials: [
        ["Punong Barangay",    "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Secretary", "assets/icon1.jpg", ""],
        ["Barangay Treasurer", "assets/icon1.jpg", ""]
      ],
      sk: [
        ["SK Chairperson", "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""]
      ],
      contact: { address: "", phone: "", email: "", hours: "" }
    }),

    makeBrgy("Rotrottooc", {
      image: "assets/icon1.jpg",
      logo:  "assets/icon1.jpg",
      description: "",
      history: "",
      officials: [
        ["Punong Barangay",    "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Secretary", "assets/icon1.jpg", ""],
        ["Barangay Treasurer", "assets/icon1.jpg", ""]
      ],
      sk: [
        ["SK Chairperson", "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""]
      ],
      contact: { address: "", phone: "", email: "", hours: "" }
    }),

    makeBrgy("San Bartolome", {
      image: "assets/icon1.jpg",
      logo:  "assets/icon1.jpg",
      description: "",
      history: "",
      officials: [
        ["Punong Barangay",    "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Secretary", "assets/icon1.jpg", ""],
        ["Barangay Treasurer", "assets/icon1.jpg", ""]
      ],
      sk: [
        ["SK Chairperson", "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""]
      ],
      contact: { address: "", phone: "", email: "", hours: "" }
    }),

    makeBrgy("San Jose", {
      image: "assets/icon1.jpg",
      logo:  "assets/icon1.jpg",
      description: "",
      history: "",
      officials: [
        ["Punong Barangay",    "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Secretary", "assets/icon1.jpg", ""],
        ["Barangay Treasurer", "assets/icon1.jpg", ""]
      ],
      sk: [
        ["SK Chairperson", "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""]
      ],
      contact: { address: "", phone: "", email: "", hours: "" }
    }),

    makeBrgy("Taldiapan", {
      image: "assets/icon1.jpg",
      logo:  "assets/icon1.jpg",
      description: "",
      history: "",
      officials: [
        ["Punong Barangay",    "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Kagawad",   "assets/icon1.jpg", ""],
        ["Barangay Secretary", "assets/icon1.jpg", ""],
        ["Barangay Treasurer", "assets/icon1.jpg", ""]
      ],
      sk: [
        ["SK Chairperson", "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""],
        ["SK Kagawad",     "assets/icon1.jpg", ""]
      ],
      contact: { address: "", phone: "", email: "", hours: "" }
    })
  ],

  // ============================================================
  // SERVICES
  // ============================================================
  services: [
      {
          "name": "Business permits",
          "desc": "Bagong permit, renewal, at closure ng negosyo.",
          "office": "Business Permits and Licensing Office",
          "floor": "1st Floor",
          "reqs": "Barangay clearance, DTI/SEC registration, lease contract or land title",
          "reqList": [
              "Barangay business clearance",
              "DTI (sole proprietor) o SEC/CDA registration",
              "Community Tax Certificate (cedula)",
              "Lease contract o titulo/tax declaration ng lugar ng negosyo",
              "Zoning o locational clearance",
              "Sanitary permit at Fire Safety Inspection Certificate",
              "Para sa renewal: nakaraang Mayor's Permit, resibo ng bayad, at sales declaration"
          ],
          "steps": [
              "Kumuha ng application form sa BPLO.",
              "Ipasa ang kumpletong requirements para ma-assess ang bayarin.",
              "Magbayad sa Treasury Office at itago ang opisyal na resibo.",
              "Kunin ang Mayor's Permit o business plate sa BPLO."
          ],
          "fee": "Alinsunod sa Citizen's Charter. Itatanong sa tanggapan.",
          "time": "Ipapaalam ng tanggapan.",
          "note": "Gabay lamang ang listahang ito at maaaring magbago. Kumpirmahin sa tanggapan bago pumunta."
      },
      {
          "name": "Civil registry",
          "desc": "Birth, marriage, at death certificates; late registration at correction.",
          "office": "Local Civil Registry Office",
          "floor": "1st Floor",
          "reqs": "Valid ID, accomplished request form, applicable fees",
          "reqList": [
              "Valid ID ng humihiling",
              "Napunan na request form",
              "Buong pangalan, petsa, at lugar ng kaganapan (kapanganakan, kasal, o kamatayan)",
              "Pangalan ng mga magulang o asawa",
              "Kung kinatawan lang: authorization letter at kopya ng ID ng may-ari ng dokumento",
              "Para sa late registration o correction: mga suportang dokumento (hihingin ng opisina)"
          ],
          "steps": [
              "Pumunta sa Civil Registrar Office at humingi ng request form.",
              "Isumite ang form at valid ID.",
              "Magbayad ng kaukulang bayarin.",
              "Kunin ang dokumento sa araw na itatakda ng opisina."
          ],
          "fee": "Alinsunod sa Citizen's Charter. Itatanong sa tanggapan.",
          "time": "Ipapaalam ng tanggapan.",
          "note": "Gabay lamang ang listahang ito at maaaring magbago. Kumpirmahin sa tanggapan bago pumunta."
      },
      {
          "name": "Real property tax",
          "desc": "Bayad ng amilyar, tax declaration, at tax clearance.",
          "office": "Municipal Treasurer's Office",
          "floor": "1st Floor (Treasury Office at Municipal Assessor's Office)",
          "reqs": "Latest official receipt or tax declaration number",
          "reqList": [
              "Tax declaration number o pinakahuling opisyal na resibo",
              "Valid ID",
              "Para sa tax clearance: patunay na bayad ang amilyar",
              "Para sa bagong tax declaration o transfer: titulo at deed (sa Assessor's Office)"
          ],
          "steps": [
              "Ibigay ang tax declaration number sa Treasury Office.",
              "Hintayin ang computation ng babayarang amilyar.",
              "Magbayad at kunin ang opisyal na resibo.",
              "Humiling ng tax clearance kung kailangan."
          ],
          "fee": "Alinsunod sa Citizen's Charter. Itatanong sa tanggapan.",
          "time": "Ipapaalam ng tanggapan.",
          "note": "Gabay lamang ang listahang ito at maaaring magbago. Kumpirmahin sa tanggapan bago pumunta."
      },
      {
          "name": "Health services",
          "desc": "Konsulta, bakuna, prenatal care, at medical assistance.",
          "office": "Rural Health Unit",
          "floor": "",
          "reqs": "PhilHealth ID kung meron, barangay residency",
          "reqList": [
              "PhilHealth ID kung meron",
              "Patunay ng paninirahan sa barangay",
              "Valid ID",
              "Para sa prenatal at bakuna: dalhin ang health record o booklet kung meron na"
          ],
          "steps": [
              "Pumunta sa Rural Health Unit at magpa-rehistro.",
              "Magpakonsulta sa nurse o doktor.",
              "Sundin ang payo at iskedyul ng follow-up o bakuna."
          ],
          "fee": "Alinsunod sa Citizen's Charter. Itatanong sa tanggapan.",
          "time": "Ipapaalam ng tanggapan.",
          "note": "Gabay lamang ang listahang ito at maaaring magbago. Kumpirmahin sa tanggapan bago pumunta."
      },
      {
          "name": "Social assistance",
          "desc": "Tulong para sa senior citizens, PWD, solo parents at pamilyang nangangailangan.",
          "office": "Municipal Social Welfare and Development Office (MSWDO)",
          "floor": "1st Floor",
          "reqs": "Valid ID, barangay certificate of indigency",
          "reqList": [
              "Valid ID",
              "Barangay certificate of indigency",
              "Para sa senior citizen: Senior Citizen ID o birth certificate",
              "Para sa PWD: PWD ID o medical certificate",
              "Para sa solo parent: Solo Parent ID o kaukulang dokumento",
              "Para sa medical assistance: reseta o medical abstract (kung kailangan)"
          ],
          "steps": [
              "Kumuha ng barangay certificate of indigency.",
              "Pumunta sa MSWDO at makipag-usap sa social worker.",
              "Isumite ang requirements para ma-assess ang pangangailangan.",
              "Hintayin ang abiso ng opisina."
          ],
          "fee": "Alinsunod sa Citizen's Charter. Itatanong sa tanggapan.",
          "time": "Ipapaalam ng tanggapan.",
          "note": "Gabay lamang ang listahang ito at maaaring magbago. Kumpirmahin sa tanggapan bago pumunta."
      },
      {
          "name": "Agriculture support",
          "desc": "Binhi, technical assistance, at programa para sa magsasaka.",
          "office": "Municipal Agriculture Office",
          "floor": "",
          "reqs": "RSBSA registration, barangay certification",
          "reqList": [
              "RSBSA registration o farmer ID",
              "Barangay certification",
              "Valid ID",
              "Impormasyon tungkol sa sinasaka (lugar at laki ng lupa)",
              "Para sa binhi at pataba: sulat ng kahilingan kung hinihingi ng programa"
          ],
          "steps": [
              "Magparehistro o i-update ang RSBSA sa opisina.",
              "Magtanong tungkol sa mga bukas na programa.",
              "Isumite ang requirements para sa napiling programa.",
              "Hintayin ang iskedyul ng distribusyon o pagbisita."
          ],
          "fee": "Alinsunod sa Citizen's Charter. Itatanong sa tanggapan.",
          "time": "Ipapaalam ng tanggapan.",
          "note": "Gabay lamang ang listahang ito at maaaring magbago. Kumpirmahin sa tanggapan bago pumunta."
      },
      {
          "name": "Building permits",
          "desc": "Building, occupancy, at electrical permits; public works requests.",
          "office": "Municipal Engineering Office",
          "floor": "1st Floor",
          "reqs": "Lot title, signed plans, barangay clearance",
          "reqList": [
              "Titulo ng lote o tax declaration",
              "Plano na pirmado at selyado ng lisensyadong propesyonal",
              "Barangay clearance",
              "Zoning o locational clearance",
              "Community Tax Certificate (cedula)",
              "Para sa occupancy permit: patunay na tapos na ang gusali ayon sa plano"
          ],
          "steps": [
              "Ipasa ang plano at requirements sa Engineering Office.",
              "Hintayin ang review at assessment ng bayarin.",
              "Magbayad sa Treasury Office.",
              "Kunin ang permit bago magsimula ng konstruksyon."
          ],
          "fee": "Alinsunod sa Citizen's Charter. Itatanong sa tanggapan.",
          "time": "Ipapaalam ng tanggapan.",
          "note": "Gabay lamang ang listahang ito at maaaring magbago. Kumpirmahin sa tanggapan bago pumunta."
      },
      {
          "name": "Disaster response",
          "desc": "Emergency response, rescue, at relief operations.",
          "office": "Municipal Disaster Risk Reduction and Management Office (MDRRMO / LDRRM Office)",
          "floor": "1st Floor",
          "reqs": "Tumawag sa hotline para sa agarang tulong",
          "reqList": [
              "Tumawag sa hotline ng MDRRMO",
              "Sabihin ang eksaktong lokasyon at malapit na landmark",
              "Ilarawan ang emergency at kung ilan ang apektado",
              "Manatili sa linya hanggang sabihin ng operator"
          ],
          "steps": [
              "Tumawag agad sa hotline (tingnan ang Contact page).",
              "Ibigay ang buong detalye ng sitwasyon.",
              "Maghintay sa ligtas na lugar habang papunta ang rescue team."
          ],
          "fee": "Alinsunod sa Citizen's Charter. Itatanong sa tanggapan.",
          "time": "Ipapaalam ng tanggapan.",
          "note": "Gabay lamang ang listahang ito at maaaring magbago. Kumpirmahin sa tanggapan bago pumunta."
      },
      {
          "name": "Trabaho at PESO",
          "desc": "Job referral, job fair, at programa sa pagtatrabaho para sa kabataan at mamamayan.",
          "office": "Public Employment Service Office (PESO)",
          "floor": "2nd Floor",
          "reqs": "Resume, valid ID, barangay clearance",
          "reqList": [
              "Resume o bio-data",
              "Valid ID",
              "Barangay clearance",
              "1x1 o 2x2 na larawan",
              "Diploma o transcript kung meron"
          ],
          "steps": [
              "Magparehistro sa PESO.",
              "Ipasa ang resume at requirements.",
              "Makatanggap ng referral o abiso sa mga bakanteng trabaho."
          ],
          "fee": "Alinsunod sa Citizen's Charter. Itatanong sa tanggapan.",
          "time": "Ipapaalam ng tanggapan.",
          "note": "Gabay lamang ang listahang ito at maaaring magbago. Kumpirmahin sa tanggapan bago pumunta."
      },
      {
          "name": "Environment (MENRO)",
          "desc": "Environmental clearance, tree-cutting endorsement, solid waste, at programang pangkalikasan.",
          "office": "Municipal Environment and Natural Resources Office (MENRO)",
          "floor": "2nd Floor",
          "reqs": "Sulat ng kahilingan, barangay endorsement, valid ID",
          "reqList": [
              "Sulat ng kahilingan",
              "Barangay endorsement",
              "Valid ID",
              "Patunay ng pagmamay-ari o awtoridad sa lugar",
              "Karagdagang dokumento ayon sa uri ng hiling (sasabihin ng opisina)"
          ],
          "steps": [
              "Isumite ang sulat at requirements sa MENRO.",
              "Hintayin ang inspeksyon o assessment kung kailangan.",
              "Kunin ang clearance o sagot ng opisina."
          ],
          "fee": "Alinsunod sa Citizen's Charter. Itatanong sa tanggapan.",
          "time": "Ipapaalam ng tanggapan.",
          "note": "Gabay lamang ang listahang ito at maaaring magbago. Kumpirmahin sa tanggapan bago pumunta."
      },
      {
          "name": "Tax declaration at assessment",
          "desc": "Tax declaration, transfer of ownership, at certification ng ari-arian.",
          "office": "Municipal Assessor's Office",
          "floor": "1st Floor",
          "reqs": "Titulo o deed, lumang tax declaration, valid ID",
          "reqList": [
              "Valid ID",
              "Titulo, deed of sale, o iba pang patunay ng pagmamay-ari",
              "Pinakahuling tax declaration",
              "Tax clearance o resibo ng amilyar",
              "Para sa transfer: karagdagang dokumentong hihingin ng opisina"
          ],
          "steps": [
              "Ipasa ang mga dokumento sa Assessor's Office.",
              "Hintayin ang assessment at pagproseso.",
              "Kunin ang bagong tax declaration o certification."
          ],
          "fee": "Alinsunod sa Citizen's Charter. Itatanong sa tanggapan.",
          "time": "Ipapaalam ng tanggapan.",
          "note": "Gabay lamang ang listahang ito at maaaring magbago. Kumpirmahin sa tanggapan bago pumunta."
      },
      {
          "name": "Senior citizens (OSCA)",
          "desc": "Senior citizen ID, benepisyo, at tulong para sa mga nakatatanda.",
          "office": "Senior Citizens Affairs Office",
          "floor": "1st Floor",
          "reqs": "Patunay ng edad (60 pataas), larawan, barangay certificate",
          "reqList": [
              "Patunay ng edad (birth certificate o katumbas)",
              "Dalawang larawan (1x1 o 2x2)",
              "Barangay certificate of residency",
              "Valid ID kung meron"
          ],
          "steps": [
              "Magparehistro sa Senior Citizens Affairs Office.",
              "Isumite ang requirements.",
              "Kunin ang ID at alamin ang mga benepisyo at diskwento."
          ],
          "fee": "Alinsunod sa Citizen's Charter. Itatanong sa tanggapan.",
          "time": "Ipapaalam ng tanggapan.",
          "note": "Gabay lamang ang listahang ito at maaaring magbago. Kumpirmahin sa tanggapan bago pumunta."
      },
      {
          "name": "Planning at zoning",
          "desc": "Zoning o locational clearance at impormasyon sa development plans ng bayan.",
          "office": "Municipal Planning and Development Office",
          "floor": "1st Floor",
          "reqs": "Sulat ng aplikasyon, titulo o tax declaration, vicinity map",
          "reqList": [
              "Sulat ng aplikasyon",
              "Titulo o tax declaration ng lote",
              "Vicinity map o site development plan",
              "Barangay clearance",
              "Valid ID"
          ],
          "steps": [
              "Isumite ang aplikasyon at mga dokumento.",
              "Hintayin ang pagsusuri ng opisina.",
              "Kunin ang clearance o sagot sa iyong kahilingan."
          ],
          "fee": "Alinsunod sa Citizen's Charter. Itatanong sa tanggapan.",
          "time": "Ipapaalam ng tanggapan.",
          "note": "Gabay lamang ang listahang ito at maaaring magbago. Kumpirmahin sa tanggapan bago pumunta."
      },
      {
          "name": "Tanggapan ng Alkalde",
          "desc": "Mga sulat-kahilingan, tulong, sertipikasyon, at appointment sa Punong Bayan.",
          "office": "Office of the Municipal Mayor at Mayor's Office Extension",
          "floor": "2nd Floor",
          "reqs": "Sulat ng kahilingan, valid ID, suportang dokumento",
          "reqList": [
              "Sulat ng kahilingan na naka-address sa Punong Bayan",
              "Valid ID",
              "Mga suportang dokumento ayon sa hinihingi",
              "Para sa appointment: ipaalam ang layunin ng pagpupulong"
          ],
          "steps": [
              "Pumunta sa Mayor's Office at ipasa ang sulat o kahilingan.",
              "Hintayin ang abiso o iskedyul ng opisina.",
              "Sundin ang tagubilin ng kawani."
          ],
          "fee": "Alinsunod sa Citizen's Charter. Itatanong sa tanggapan.",
          "time": "Ipapaalam ng tanggapan.",
          "note": "Gabay lamang ang listahang ito at maaaring magbago. Kumpirmahin sa tanggapan bago pumunta."
      },
      {
          "name": "DILG — Local governance",
          "desc": "Tulong at gabay sa usaping pamamahala, hinaing, at referral sa tamang ahensya.",
          "office": "Department of the Interior and Local Government (DILG) Office",
          "floor": "2nd Floor",
          "reqs": "Nakasulat na hinaing o tanong, valid ID, suportang dokumento",
          "reqList": [
              "Nakasulat na hinaing o tanong",
              "Valid ID",
              "Mga suportang dokumento o ebidensya kung meron",
              "Impormasyon ng kinauukulang opisina o tao"
          ],
          "steps": [
              "Isulat ang hinaing o tanong nang malinaw.",
              "Isumite sa DILG Office kasama ang mga dokumento.",
              "Hintayin ang aksyon o referral ng opisina."
          ],
          "fee": "Alinsunod sa Citizen's Charter. Itatanong sa tanggapan.",
          "time": "Ipapaalam ng tanggapan.",
          "note": "Gabay lamang ang listahang ito at maaaring magbago. Kumpirmahin sa tanggapan bago pumunta."
      },
      {
          "name": "Trabaho sa munisipyo (HRMO)",
          "desc": "Aplikasyon sa bakanteng posisyon at mga rekord ng kawani ng bayan.",
          "office": "Human Resource Management Office (HRMO)",
          "floor": "2nd Floor",
          "reqs": "Letter of intent, Personal Data Sheet, diploma/TOR, eligibility",
          "reqList": [
              "Letter of intent",
              "Napunan na Personal Data Sheet",
              "Diploma o Transcript of Records",
              "Katibayan ng eligibility (kung kailangan sa posisyon)",
              "Mga sertipiko ng training at karanasan"
          ],
          "steps": [
              "Alamin sa HRMO ang mga bakanteng posisyon.",
              "Ipasa ang kumpletong aplikasyon.",
              "Hintayin ang abiso para sa pagsusuri o panayam."
          ],
          "fee": "Alinsunod sa Citizen's Charter. Itatanong sa tanggapan.",
          "time": "Ipapaalam ng tanggapan.",
          "note": "Gabay lamang ang listahang ito at maaaring magbago. Kumpirmahin sa tanggapan bago pumunta."
      },
      {
          "name": "Procurement at supply",
          "desc": "Supplier registration, bid documents, at impormasyon sa pagbili ng munisipyo.",
          "office": "Property and Supply Office",
          "floor": "2nd Floor",
          "reqs": "Mayor's permit, DTI/SEC, BIR registration, PhilGEPS",
          "reqList": [
              "Mayor's permit",
              "DTI o SEC/CDA registration",
              "BIR certificate of registration",
              "PhilGEPS registration para sa mga bidding",
              "Sulat ng interes o quotation"
          ],
          "steps": [
              "Alamin sa opisina ang mga bukas na bidding o canvass.",
              "Ihanda at isumite ang mga dokumento at quotation.",
              "Hintayin ang resulta ng pagsusuri."
          ],
          "fee": "Alinsunod sa Citizen's Charter. Itatanong sa tanggapan.",
          "time": "Ipapaalam ng tanggapan.",
          "note": "Gabay lamang ang listahang ito at maaaring magbago. Kumpirmahin sa tanggapan bago pumunta."
      },
      {
          "name": "Budget at accounting",
          "desc": "Tanong tungkol sa budget ng bayan, bayad sa mga proyekto, at pondo.",
          "office": "Budget Office at Accounting Office",
          "floor": "2nd Floor",
          "reqs": "Sulat ng tanong, valid ID",
          "reqList": [
              "Sulat o tanong na malinaw ang hinihingi",
              "Valid ID",
              "Sanggunian ng proyekto o bayad (kung meron)",
              "Para sa kopya ng dokumento: kahilingan sa ilalim ng FOI"
          ],
          "steps": [
              "Isumite ang tanong sa kaukulang opisina.",
              "Hintayin ang sagot o dokumento.",
              "Tingnan din ang Transparency page para sa mga nailathalang ulat."
          ],
          "fee": "Alinsunod sa Citizen's Charter. Itatanong sa tanggapan.",
          "time": "Ipapaalam ng tanggapan.",
          "note": "Gabay lamang ang listahang ito at maaaring magbago. Kumpirmahin sa tanggapan bago pumunta."
      },
      {
          "name": "BIR services",
          "desc": "Tulong sa usaping buwis at rehistrasyon sa Bureau of Internal Revenue.",
          "office": "Bureau of Internal Revenue (BIR) Office",
          "floor": "1st Floor",
          "reqs": "Valid ID, birth certificate, at dokumentong hihingin ng BIR",
          "reqList": [
              "Valid ID",
              "Birth certificate o katumbas na dokumento",
              "Mga dokumentong hihingin ng BIR ayon sa serbisyo",
              "Para sa negosyo: DTI o SEC registration"
          ],
          "steps": [
              "Magtanong sa BIR Office kung anong form o dokumento ang kailangan.",
              "Isumite ang mga dokumento.",
              "Sundin ang tagubilin ng kawani ng BIR."
          ],
          "fee": "Alinsunod sa Citizen's Charter. Itatanong sa tanggapan.",
          "time": "Ipapaalam ng tanggapan.",
          "note": "Gabay lamang ang listahang ito at maaaring magbago. Kumpirmahin sa tanggapan bago pumunta."
      },
      {
          "name": "COA — audit reports",
          "desc": "Pagtingin sa taunang audit reports ng bayan.",
          "office": "Commission on Audit (COA) Office",
          "floor": "1st Floor",
          "reqs": "Sulat ng kahilingan, valid ID",
          "reqList": [
              "Sulat ng kahilingan na nagsasabi kung anong ulat at taon",
              "Valid ID",
              "Layunin ng paghiling (kung hinihingi)"
          ],
          "steps": [
              "Isumite ang kahilingan sa tanggapan.",
              "Hintayin ang abiso kung kailan makukuha o makikita ang ulat.",
              "Tingnan din ang Transparency page."
          ],
          "fee": "Alinsunod sa Citizen's Charter. Itatanong sa tanggapan.",
          "time": "Ipapaalam ng tanggapan.",
          "note": "Gabay lamang ang listahang ito at maaaring magbago. Kumpirmahin sa tanggapan bago pumunta."
      },
      {
          "name": "Paggamit ng Don Iluminado V. Pobre, Sr. Hall",
          "desc": "Paghiling na gamitin ang hall ng munisipyo para sa pagpupulong o okasyon.",
          "office": "Office of the Municipal Mayor (Don Iluminado V. Pobre, Sr. Hall)",
          "floor": "2nd Floor",
          "reqs": "Sulat ng kahilingan na may petsa, oras, at layunin",
          "reqList": [
              "Sulat ng kahilingan na naka-address sa Punong Bayan",
              "Petsa at oras ng gagamitin",
              "Layunin at inaasahang bilang ng dadalo",
              "Pangalan at contact number ng nagre-request"
          ],
          "steps": [
              "Magpasa ng sulat sa Mayor's Office.",
              "Hintayin ang abiso ng pag-apruba.",
              "Sundin ang mga patakaran sa paggamit ng hall."
          ],
          "fee": "Alinsunod sa Citizen's Charter. Itatanong sa tanggapan.",
          "time": "Ipapaalam ng tanggapan.",
          "note": "Gabay lamang ang listahang ito at maaaring magbago. Kumpirmahin sa tanggapan bago pumunta."
      }
  ],

  directory: [
      {
          "floor": "1st Floor",
          "offices": [
              {
                  "name": "Civil Registrar Office",
                  "svc": 1
              },
              {
                  "name": "Treasury Office",
                  "svc": 2
              },
              {
                  "name": "Business Permit Licensing Office",
                  "svc": 0
              },
              {
                  "name": "Municipal Assessor's Office",
                  "svc": 10
              },
              {
                  "name": "Engineering Office",
                  "svc": 6
              },
              {
                  "name": "Municipal Planning & Dev't. Office",
                  "svc": 12
              },
              {
                  "name": "Municipal Social Welfare & Dev't. Office",
                  "svc": 4
              },
              {
                  "name": "Senior Citizens Affairs Office",
                  "svc": 11
              },
              {
                  "name": "Commission on Audit",
                  "svc": 19
              },
              {
                  "name": "LDRRM Office",
                  "svc": 7
              },
              {
                  "name": "Bureau of Internal Revenue Office",
                  "svc": 18
              }
          ]
      },
      {
          "floor": "2nd Floor",
          "offices": [
              {
                  "name": "Office of the Municipal Mayor",
                  "svc": 13
              },
              {
                  "name": "Office of the Municipal Mayor - Extension",
                  "svc": 13
              },
              {
                  "name": "Don Iluminado V. Pobre, Sr. Hall",
                  "svc": 20
              },
              {
                  "name": "PESO",
                  "svc": 8
              },
              {
                  "name": "DILG",
                  "svc": 14
              },
              {
                  "name": "MENRO",
                  "svc": 9
              },
              {
                  "name": "Property and Supply Office",
                  "svc": 16
              },
              {
                  "name": "HRMO",
                  "svc": 15
              },
              {
                  "name": "Budget Office",
                  "svc": 17
              },
              {
                  "name": "Accounting Office",
                  "svc": 17
              }
          ]
      }
  ],

  // ============================================================
  // OFFICIALS
  // ============================================================
  officials: [
    { role: "Municipal Mayor", name: "[OFFICIAL INFORMATION TO BE INSERTED]", desc: "Chief executive ng bayan ng Mayantoc.", img: "" },
    { role: "Vice Mayor", name: "[OFFICIAL INFORMATION TO BE INSERTED]", desc: "Presiding officer ng Sangguniang Bayan.", img: "" },
    { role: "Sangguniang Bayan", name: "[OFFICIAL INFORMATION TO BE INSERTED]", desc: "Mga konsehal na bumubuo ng municipal council.", img: "" },
    { role: "Municipal Administrator", name: "[OFFICIAL INFORMATION TO BE INSERTED]", desc: "Namamahala sa araw-araw na operasyon ng bayan.", img: "" },
    { role: "Municipal Treasurer", name: "[OFFICIAL INFORMATION TO BE INSERTED]", desc: "Nangangasiwa sa koleksyon at pondo ng bayan.", img: "" },
    { role: "Municipal Secretary", name: "[OFFICIAL INFORMATION TO BE INSERTED]", desc: "Tagapag-ingat ng mga rekord at ordinansa.", img: "" }
  ],

  // ============================================================
  // CAROUSEL
  // ============================================================
  carousel: [
    { img: "assets/FlagMY.png", label: "Mayantoc", title: "Summer Capital of Tarlac" }
  ],

  // ============================================================
  // NEWS
  // ============================================================
  news: [
      {
          "cat": "Anunsyo",
          "date": "Petsa — ilalagay",
          "title": "[OFFICIAL INFORMATION TO BE INSERTED]",
          "excerpt": "Dito ilalagay ang mga opisyal na anunsyo mula sa Pamahalaang Bayan ng Mayantoc.",
          "img": "assets/mayantoc.png",
          "body": [
              "[OFFICIAL INFORMATION TO BE INSERTED] — dito ilalagay ang buong nilalaman ng balita o anunsyo.",
              "Maaaring magdagdag ng ilang talata. Isang linya sa array na ito ay isang talata."
          ]
      },
      {
          "cat": "Serbisyo",
          "date": "Petsa — ilalagay",
          "title": "[OFFICIAL INFORMATION TO BE INSERTED]",
          "excerpt": "Balita tungkol sa mga programa at serbisyo ng bayan.",
          "img": "assets/mayantoc.png",
          "body": [
              "[OFFICIAL INFORMATION TO BE INSERTED] — dito ilalagay ang buong nilalaman ng balita o anunsyo.",
              "Maaaring magdagdag ng ilang talata. Isang linya sa array na ito ay isang talata."
          ]
      },
      {
          "cat": "Agrikultura",
          "date": "Petsa — ilalagay",
          "title": "[OFFICIAL INFORMATION TO BE INSERTED]",
          "excerpt": "Updates para sa mga magsasaka at programa sa agrikultura.",
          "img": "assets/mayantoc.png",
          "body": [
              "[OFFICIAL INFORMATION TO BE INSERTED] — dito ilalagay ang buong nilalaman ng balita o anunsyo.",
              "Maaaring magdagdag ng ilang talata. Isang linya sa array na ito ay isang talata."
          ]
      },
      {
          "cat": "Kalusugan",
          "date": "Petsa — ilalagay",
          "title": "[OFFICIAL INFORMATION TO BE INSERTED]",
          "excerpt": "Mga abiso mula sa Rural Health Unit.",
          "img": "assets/mayantoc.png",
          "body": [
              "[OFFICIAL INFORMATION TO BE INSERTED] — dito ilalagay ang buong nilalaman ng balita o anunsyo.",
              "Maaaring magdagdag ng ilang talata. Isang linya sa array na ito ay isang talata."
          ]
      },
      {
          "cat": "Kaligtasan",
          "date": "Petsa — ilalagay",
          "title": "[OFFICIAL INFORMATION TO BE INSERTED]",
          "excerpt": "Paalala at babala mula sa MDRRMO.",
          "img": "assets/mayantoc.png",
          "body": [
              "[OFFICIAL INFORMATION TO BE INSERTED] — dito ilalagay ang buong nilalaman ng balita o anunsyo.",
              "Maaaring magdagdag ng ilang talata. Isang linya sa array na ito ay isang talata."
          ]
      },
      {
          "cat": "Barangay",
          "date": "Petsa — ilalagay",
          "title": "[OFFICIAL INFORMATION TO BE INSERTED]",
          "excerpt": "Mga gawain at proyekto sa iba't ibang barangay.",
          "img": "assets/mayantoc.png",
          "body": [
              "[OFFICIAL INFORMATION TO BE INSERTED] — dito ilalagay ang buong nilalaman ng balita o anunsyo.",
              "Maaaring magdagdag ng ilang talata. Isang linya sa array na ito ay isang talata."
          ]
      }
  ],

  // ============================================================
  // EVENTS
  // ============================================================
  events: [
      {
          "month": "SET",
          "day": "15",
          "title": "Sesyon ng Sangguniang Bayan",
          "location": "[OFFICIAL INFORMATION TO BE INSERTED]",
          "time": "Oras — ilalagay",
          "desc": "Regular na sesyon kung saan tinatalakay ang mga ordinansa at resolusyon ng bayan. Bukas sa publiko.",
          "notes": [
              "Ang petsa, lugar, at oras ay ilalagay mula sa opisyal na abiso.",
              "Magtanong sa munisipyo para sa karagdagang detalye."
          ]
      },
      {
          "month": "OKT",
          "day": "02",
          "title": "Medical at dental mission",
          "location": "[OFFICIAL INFORMATION TO BE INSERTED]",
          "time": "Oras — ilalagay",
          "desc": "Libreng konsulta, gamot, at dental services para sa mamamayan.",
          "notes": [
              "Ang petsa, lugar, at oras ay ilalagay mula sa opisyal na abiso.",
              "Magtanong sa munisipyo para sa karagdagang detalye."
          ]
      },
      {
          "month": "OKT",
          "day": "21",
          "title": "Barangay assembly day",
          "location": "[OFFICIAL INFORMATION TO BE INSERTED]",
          "time": "Oras — ilalagay",
          "desc": "Pagtitipon ng mga residente at opisyal ng barangay para sa ulat at konsultasyon.",
          "notes": [
              "Ang petsa, lugar, at oras ay ilalagay mula sa opisyal na abiso.",
              "Magtanong sa munisipyo para sa karagdagang detalye."
          ]
      },
      {
          "month": "NOB",
          "day": "20",
          "title": "Public consultation sa budget",
          "location": "[OFFICIAL INFORMATION TO BE INSERTED]",
          "time": "Oras — ilalagay",
          "desc": "Pagkakataon ng mamamayan na magbigay ng puna at mungkahi sa panukalang budget ng bayan.",
          "notes": [
              "Ang petsa, lugar, at oras ay ilalagay mula sa opisyal na abiso.",
              "Magtanong sa munisipyo para sa karagdagang detalye."
          ]
      },
      {
          "month": "DIS",
          "day": "08",
          "title": "Pasko sa Mayantoc",
          "location": "[OFFICIAL INFORMATION TO BE INSERTED]",
          "time": "Oras — ilalagay",
          "desc": "Pagdiriwang ng Pasko ng pamahalaang bayan kasama ang mga residente.",
          "notes": [
              "Ang petsa, lugar, at oras ay ilalagay mula sa opisyal na abiso.",
              "Magtanong sa munisipyo para sa karagdagang detalye."
          ]
      }
  ],

  // ============================================================
  // AWARDS
  // ============================================================
  awards: [
    { year: "Taon — ilalagay", title: "Seal of Good Local Governance", from: "Department of the Interior and Local Government", body: "[OFFICIAL INFORMATION TO BE INSERTED] — para sa pamantayan sa financial administration, disaster preparedness at social protection." },
    { year: "Taon — ilalagay", title: "Gawad Kalasag", from: "Office of Civil Defense", body: "[OFFICIAL INFORMATION TO BE INSERTED] — pagkilala sa disaster risk reduction at humanitarian service." },
    { year: "Taon — ilalagay", title: "Red Orchid Award", from: "Department of Health", body: "[OFFICIAL INFORMATION TO BE INSERTED] — para sa tobacco-free at healthy community programs." },
    { year: "Taon — ilalagay", title: "Child-Friendly Local Governance", from: "Council for the Welfare of Children", body: "[OFFICIAL INFORMATION TO BE INSERTED] — para sa programa ukol sa karapatan ng bata." },
    { year: "Taon — ilalagay", title: "Anti-Drug Abuse Council Award", from: "Provincial Government of Tarlac", body: "[OFFICIAL INFORMATION TO BE INSERTED] — para sa community-based rehabilitation at prevention." },
    { year: "Taon — ilalagay", title: "Agri-Pinoy Recognition", from: "Department of Agriculture", body: "[OFFICIAL INFORMATION TO BE INSERTED] — para sa suporta sa magsasaka at food security." }
  ],

  awardsGallery: [
    { img: "assets/mayantoc.png", label: "Parangal", title: "Pagtanggap ng parangal para sa bayan" },
    { img: "assets/mayantoc.png", label: "Seremonya", title: "Awarding ceremony ng munisipyo" },
    { img: "assets/mayantoc.png", label: "Komunidad", title: "Pagkilala sa mga volunteer at kawani" }
  ],

  // ============================================================
  // TRANSPARENCY
  // ============================================================
  transparency: [
      {
          "icon": "file",
          "title": "Full disclosure",
          "desc": "Buong pagsisiwalat ng pinansyal at operasyonal na impormasyon.",
          "docs": [
              {
                  "name": "Full Disclosure Policy reports",
                  "url": ""
              },
              {
                  "name": "Statement of income at expenditures",
                  "url": ""
              },
              {
                  "name": "Ulat sa paggamit ng pondo",
                  "url": ""
              }
          ]
      },
      {
          "icon": "money",
          "title": "Budget at financial reports",
          "desc": "Taunang budget, financial statements, at ulat.",
          "docs": [
              {
                  "name": "Taunang budget ng bayan",
                  "url": ""
              },
              {
                  "name": "Financial statements",
                  "url": ""
              },
              {
                  "name": "Ulat ng paggasta",
                  "url": ""
              }
          ]
      },
      {
          "icon": "cart",
          "title": "Procurement",
          "desc": "Bids, awards, at oportunidad sa suplay ng bayan.",
          "docs": [
              {
                  "name": "Annual Procurement Plan",
                  "url": ""
              },
              {
                  "name": "Invitation to bid",
                  "url": ""
              },
              {
                  "name": "Notice of award",
                  "url": ""
              }
          ]
      },
      {
          "icon": "shield",
          "title": "Citizen's charter",
          "desc": "Pamantayan sa serbisyo, bayarin at haba ng proseso.",
          "docs": [
              {
                  "name": "Citizen's Charter ng munisipyo",
                  "url": ""
              },
              {
                  "name": "Listahan ng bayarin",
                  "url": ""
              },
              {
                  "name": "Haba ng proseso kada serbisyo",
                  "url": ""
              }
          ]
      },
      {
          "icon": "doc",
          "title": "Ordinansa at resolusyon",
          "desc": "Mga batas-bayan, resolusyon, at executive orders.",
          "docs": [
              {
                  "name": "Mga ordinansa",
                  "url": ""
              },
              {
                  "name": "Mga resolusyon",
                  "url": ""
              },
              {
                  "name": "Executive orders",
                  "url": ""
              }
          ]
      },
      {
          "icon": "info",
          "title": "Iba pang dokumento",
          "desc": "Karagdagang pampublikong ulat at anunsyo.",
          "docs": [
              {
                  "name": "Mga pampublikong ulat",
                  "url": ""
              },
              {
                  "name": "Mga anunsyo at abiso",
                  "url": ""
              }
          ]
      }
  ],

  // ============================================================
  // EMERGENCY
  // ============================================================
  emergency: [
    { name: "MDRRMO", desc: "Disaster response at rescue" },
    { name: "PNP", desc: "Philippine National Police" },
    { name: "BFP", desc: "Bureau of Fire Protection" },
    { name: "RHU", desc: "Rural Health Unit" },
    { name: "Municipal Hall", desc: "Tanggapan ng pamahalaang bayan" }
  ]
};

/* ==================================================================
   SEARCH INDEX
   ================================================================== */
window.MAY.SEARCH = [
  ...window.MAY.DATA.barangays.map(b => ({ title: b.name, type: "Barangay", meta: "Barangay ng Mayantoc", url: "barangays.html" })),
  ...window.MAY.DATA.services.map(s => ({ title: s.name, type: "Serbisyo", meta: s.office, url: "services.html" })),
  ...window.MAY.DATA.awards.map(a => ({ title: a.title, type: "Parangal", meta: a.from, url: "awards.html" })),
  ...window.MAY.DATA.transparency.map(t => ({ title: t.title, type: "Transparency", meta: t.desc, url: "transparency.html" })),
  ...window.MAY.DATA.events.map(e => ({ title: e.title, type: "Event", meta: e.location, url: "events.html" })),
  ...window.MAY.DATA.emergency.map(e => ({ title: e.name, type: "Emergency", meta: e.desc, url: "contact.html" }))
];

/* ==================================================================
   ICONS
   ================================================================== */
window.MAY.ICONS = {
  file:  '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>',
  money: '<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  cart:  '<rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  doc:   '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
  info:  '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  arrow: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
  trophy:'<path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3a3 3 0 0 1-3 3"/><path d="M7 5H4a3 3 0 0 0 3 3"/>'
};

/* ==================================================================
   LIVE CLOCK
   ================================================================== */
(function () {
  const clockEl = document.getElementById('live-clock');
  if (!clockEl) return;
  const dateEl = clockEl.querySelector('.header__clock-date');
  const timeEl = clockEl.querySelector('.header__clock-time');
  const TIMEZONE = 'Asia/Manila';
  function updateClock() {
    const now = new Date();
    const petsa = new Intl.DateTimeFormat('fil-PH', { timeZone: TIMEZONE, weekday: 'short', month: 'short', day: 'numeric' }).format(now);
    const oras = new Intl.DateTimeFormat('fil-PH', { timeZone: TIMEZONE, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }).format(now);
    if (dateEl) dateEl.textContent = petsa;
    if (timeEl) timeEl.textContent = oras;
  }
  updateClock();
  setInterval(updateClock, 1000);
})();