 <!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>[Author Name] — E-Bookshelf</title>
  <link rel="preconnect" href="https://googleapis.com" />
  <link rel="preconnect" href="https://gstatic.com" crossorigin />
  <link href="https://googleapis.com" rel="stylesheet" />
  <link rel="stylesheet" href="styles.css" />
</head>
<body class="books-page">

  <!-- Navigation: About First -->
  <header class="site-header">
    <div class="container header-inner">
      <a href="index.html" class="brand">[Author Name]</a>
      <nav class="nav-links" aria-label="Primary Navigation">
        <a href="index.html">About</a>
        <a href="books.html" class="active">Books</a>
        <a href="index.html#contact">Contact</a>
      </nav>
    </div>
  </header>

  <!-- Books Page Header -->
  <section class="books-hero">
    <div class="container books-hero-inner">
      <div>
        <p class="eyebrow">E-Bookshelf</p>
        <h1>Published Works</h1>
        <p class="section-desc">Explore all 20 books below. Each title links directly to Amazon for print and digital editions.</p>
      </div>
      <div class="filter-bar">
        <input
          type="search"
          id="book-search"
          placeholder="Filter by title, year, or keyword..."
          aria-label="Filter books"
        />
      </div>
    </div>
  </section>

  <!-- Alternating 20-Book Sections -->
  <main id="book-list" class="alternating-book-list" aria-live="polite">
    <!-- Rendered dynamically by books.js -->
  </main>

  <!-- Footer -->
  <footer class="site-footer">
    <div class="container footer-inner">
      <p>&copy; <span id="year"></span> [Author Name]. All rights reserved.</p>
      <div class="footer-links">
        <a href="index.html">About</a>
        <a href="books.html">Books</a>
        <a href="https://substack.com" target="_blank" rel="noopener noreferrer">Substack</a>
      </div>
    </div>
  </footer>

  <script src="books.js"></script>
</body>
</html>
