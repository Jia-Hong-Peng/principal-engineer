function serializeBook(book) {
  return {
    id: book.id,
    title: book.title,
    author: book.author,
    href: `/dashboard/books/${book.id}`,
  };
}

module.exports = { listBooks: (books) => books.map(serializeBook) };
