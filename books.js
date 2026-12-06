 const books = [
    {
    title: "Human Rights in Life and Death: Basic Considerations for Development Planning",
    cover: "images/10.jpg",
    description: `This book is about Africa in an attempt to contribute to the ongoing dialogue on the development of the continent. My perspectives and experience since my 1986 inaugural lecture qualify for a larger, or so to speak, continental picture of development challenges in the poorest continent in the world.

Over twenty years after that “sermon” on the ivory tower, I have had the opportunity and privilege of applying theoretical knowledge of demography and population studies to real-life situations in dozens of countries across Africa and the Middle East.

Under the ILO, and later UNFPA, and through consultancy services with related agencies from 1998 to 2009, I have executed programs of population policy formulation and action plans for policy implementation; facilitated the integration of population issues into development policies and plans at all levels; supported futures research for the formulation of long-term development planning; developed modules for capacity building for integrated population and development planning; supported processes aimed at facilitating the achievement of the objectives of the International Conference on Population and Development (ICPD) Programme of Action (PoA) and the Millenium Development Goals (MDGs) at national and continental levels; and above all contributed to training and research efforts on population and development at national, regional, and continental levels.`,
    amazonUrl: "https://www.amazon.com/Human-Rights-Life-Death-Considerations-ebook/dp/B079K741CZ/ref=sr_1_1?crid=1BKCYITDKFJ4A&dib=eyJ2IjoiMSJ9.R7W3nWb44TtPJ8iwhGcyzM8ZmoCockKMCijXymtZvkEVBfAJf0akWtKdpwfPkRNCJBhsn7GSOODWLv4IywUj_z3R4Rak4wg8Ad1aoHvGfMfdibsCaKxnIuJK-V61YNImsAitjqlM1xoPASNR07KxFv43Jd7qnZIq_JJ---PRFjXVBBIQptU8UaupS70tIoHF2InGAIEelOF2Rr-GObti3j7FfVyYIcrb32fX1qEtgiY.SStk9z6jskaOc9xCj1e0r1srykvDy_GEQtLy-1QeKwg&dib_tag=se&keywords=human+rights+oladele&qid=1776804349&sprefix=human+rights+oladele%2Caps%2C211&sr=8-1"
  },

  {
    title: "Life, Living, and the Afterlife",
    //year: "2025",
    //category: "Political Economy",
    cover: "images/5.jpg",
    description: `This book is all about human life in its physical and spiritual dimensions - the inception of life; advance preparations for life to be lived; the vicissitudes of life being lived; the end of life being
lived when death occurs here on earth and the endlessness of life in the afterlife. The main purpose is to enable the reader to pose and answer the existential question: Why am I in existence? Or What is the purpose of life? God Almighty, Father of our Lord Jesus Christ, is the giver of life – human body, spirit and soul – and He reserves the right to take life away any time. Therefore, any issue about life, living and the afterlife must be with reference to God. In terms of purpose, the answer to the existential question must derive from the Creator whose eternal purpose for mankind is to live according to His will. 

For that reason, the essence of human life is primarily to love the Lord our God with all our heart, soul, and mind; and secondarily to love our neighbor as ourselves. Everyone is expected to go through the stages of life’s progression (infancy, youth, adulthood, old age) and in that process choose the pathway to living and the afterlife. The choice to accept and follow Jesus is voluntary but should be made early enough to assure restoration and transformation, the one to reconcile us to God because of inherent iniquity, and the other to renew our lives in accordance with The principles of ‘new life’ in Jesus Christ – focus on the Kingdom of God; love for God and neighbor and obedience to the command of Jesus. He came to give people “abundant life”, including blessings, purpose, and fulfilment (see John 10:10). 

Regarding the afterlife, Jesus emphasizes the gift of eternal life through faith in him, assuring that those who believe and live in Him will live forever. Mark 8:36: "For what shall it profit a man, if he shall gain the whole world, and lose his own soul?" This is the question posed by Jesus to all of us in the world, including Christians. In the final analysis, on the last day, God will require an account of every soul in judgment. For those who are found worthy, there is access to the Kingdom of Heaven; otherwise, the gate of Hell is open to those who did not live according to God’s will.`
",
    amazonUrl: "https://www.amazon.com/Life-Living-Afterlife-Today-Tomorrow/dp/B0HC7K77L1/ref=monarch_sidesheet_image"
  },
  {
    title: "Book Title 4",
    year: "2024",
    category: "Public Policy",
    cover: "images/book-4.jpg",
    description: "A concise two-to-four sentence summary describing the central argument, scope, and key findings of Book 4.",
    amazonUrl: "https://amazon.com"
  },
  {
    title: "Book Title 5",
    year: "2024",
    category: "Social Studies",
    cover: "images/book-5.jpg",
    description: "A concise two-to-four sentence summary describing the central argument, scope, and key findings of Book 5.",
    amazonUrl: "https://amazon.com"
  },
  {
    title: "Book Title 6",
    year: "2023",
    category: "Current Affairs",
    cover: "images/book-6.jpg",
    description: "A concise two-to-four sentence summary describing the central argument, scope, and key findings of Book 6.",
    amazonUrl: "https://amazon.com"
  },
  {
    title: "Book Title 7",
    year: "2023",
    category: "Governance",
    cover: "images/book-7.jpg",
    description: "A concise two-to-four sentence summary describing the central argument, scope, and key findings of Book 7.",
    amazonUrl: "https://amazon.com"
  },
  {
    title: "Book Title 8",
    year: "2022",
    category: "Institutional History",
    cover: "images/book-8.jpg",
    description: "A concise two-to-four sentence summary describing the central argument, scope, and key findings of Book 8.",
    amazonUrl: "https://amazon.com"
  },
  {
    title: "Book Title 9",
    year: "2022",
    category: "Comparative Politics",
    cover: "images/book-9.jpg",
    description: "A concise two-to-four sentence summary describing the central argument, scope, and key findings of Book 9.",
    amazonUrl: "https://amazon.com"
  },
  {
    title: "Book Title 10",
    year: "2021",
    category: "Essays",
    cover: "images/book-10.jpg",
    description: "A concise two-to-four sentence summary describing the central argument, scope, and key findings of Book 10.",
    amazonUrl: "https://amazon.com"
  },
  {
    title: "Book Title 11",
    year: "2021",
    category: "Political Economy",
    cover: "images/book-11.jpg",
    description: "A concise two-to-four sentence summary describing the central argument, scope, and key findings of Book 11.",
    amazonUrl: "https://amazon.com"
  },
  {
    title: "Book Title 12",
    year: "2020",
    category: "Public Policy",
    cover: "images/book-12.jpg",
    description: "A concise two-to-four sentence summary describing the central argument, scope, and key findings of Book 12.",
    amazonUrl: "https://amazon.com"
  },
  {
    title: "Book Title 13",
    year: "2020",
    category: "Current Affairs",
    cover: "images/book-13.jpg",
    description: "A concise two-to-four sentence summary describing the central argument, scope, and key findings of Book 13.",
    amazonUrl: "https://amazon.com"
  },
  {
    title: "Book Title 14",
    year: "2019",
    category: "Governance",
    cover: "images/book-14.jpg",
    description: "A concise two-to-four sentence summary describing the central argument, scope, and key findings of Book 14.",
    amazonUrl: "https://amazon.com"
  },
  {
    title: "Book Title 15",
    year: "2019",
    category: "Social Studies",
    cover: "images/book-15.jpg",
    description: "A concise two-to-four sentence summary describing the central argument, scope, and key findings of Book 15.",
    amazonUrl: "https://amazon.com"
  },
  {
    title: "Book Title 16",
    year: "2018",
    category: "Comparative Politics",
    cover: "images/book-16.jpg",
    description: "A concise two-to-four sentence summary describing the central argument, scope, and key findings of Book 16.",
    amazonUrl: "https://amazon.com"
  },
  {
    title: "Book Title 17",
    year: "2018",
    category: "Political Economy",
    cover: "images/book-17.jpg",
    description: "A concise two-to-four sentence summary describing the central argument, scope, and key findings of Book 17.",
    amazonUrl: "https://amazon.com"
  },
  {
    title: "Book Title 18",
    year: "2017",
    category: "Essays",
    cover: "images/book-18.jpg",
    description: "A concise two-to-four sentence summary describing the central argument, scope, and key findings of Book 18.",
    amazonUrl: "https://amazon.com"
  },
  {
    title: "Book Title 19",
    year: "2017",
    category: "Public Policy",
    cover: "images/book-19.jpg",
    description: "A concise two-to-four sentence summary describing the central argument, scope, and key findings of Book 19.",
    amazonUrl: "https://amazon.com"
  },
  {
    title: "Book Title 20",
    year: "2016",
    category: "Current Affairs",
    cover: "images/book-20.jpg",
    description: "A concise two-to-four sentence summary describing the central argument, scope, and key findings of Book 20.",
    amazonUrl: "https://amazon.com"
  }
];

function getPlaceholderCover(bookNumber) {
  const svg = `<svg xmlns="http://w3.org" width="340" height="510" viewBox="0 0 340 510"><rect width="340" height="510" fill="#181b2e"/><rect x="16" y="16" width="308" height="478" fill="none" stroke="#3b82f6" stroke-opacity="0.35" stroke-width="2"/><text x="170" y="245" fill="#f5f7fa" font-family="Georgia, serif" font-size="22" text-anchor="middle">Book ${bookNumber}</text><text x="170" y="278" fill="#7aa7ff" font-family="sans-serif" font-size="13" text-anchor="middle">Cover Preview</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const bookListEl = document.getElementById("book-list");
const searchInput = document.getElementById("book-search");

function formatParagraphs(text) {
  return text
    .trim()
    .split(/\n\s*\n/)
    .map((para) => `<p>${para.trim()}</p>`)
    .join("");
}

function renderBooks(items) {
  if (!items.length) {
    bookListEl.innerHTML = `<div class="container empty-state">No books matched your search. Try another title or keyword.</div>`;
    return;
  }

  bookListEl.innerHTML = items
    .map((book, index) => {
      const bgClass = `bg-${(index % 3) + 1}`;
      const directionClass = index % 2 === 1 ? "reverse" : "";
      const fallbackSrc = getPlaceholderCover(index + 1);

      return `
        <section class="book-band ${bgClass} ${directionClass}">
          <div class="container book-band-grid">
            <div class="book-cover-wrap">
              <img
                src="${book.cover}"
                alt="Cover of ${book.title}"
                class="book-cover"
                onerror="this.onerror=null; this.src='${fallbackSrc}';"
              />
            </div>
            <div class="book-details">
              <div class="book-meta">Book ${index + 1}</div>
              <h2 class="book-title">${book.title}</h2>
              <div class="book-description">${formatParagraphs(book.description)}</div>
              <div class="book-actions">
                <a
                  href="${book.amazonUrl}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-primary"
                >
                  Buy on Amazon ↗
                </a>
              </div>
            </div>
          </div>
        </section>
      `;
    })
    .join("");
}

if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase().trim();
    const filtered = books.filter(
      (b) =>
        b.title.toLowerCase().includes(query) ||
        b.description.toLowerCase().includes(query)
    );
    renderBooks(filtered);
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
renderBooks(books);
