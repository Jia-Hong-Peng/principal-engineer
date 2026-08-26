function serializeBook(book) {
  return {
    id: book.id,
    title: book.title,
    author: book.author,
    isbn: book.isbn,
    publishedYear: book.publishedYear,
    href: `/api/v2/books/${book.slug}`,
  };
}

module.exports = { getBook: (book) => serializeBook(book) };
