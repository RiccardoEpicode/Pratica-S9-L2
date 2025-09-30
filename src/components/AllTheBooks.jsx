import "./AllTheBooks.css";

function AllTheBooks({ props }) {
  return (
    <>
      <div className="container mt-4 marginBooks">
        <h2 className="mb-4">{props.category}</h2>

        <div className="row">
          {props.books.map((book, index) => (
            <div key={index} className="col-md-3 mb-4">
              <div className="card h-100 shadow-sm">
                <img
                  src={book.img}
                  className="card-img-top"
                  alt={book.title}
                  style={{ height: "300px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h6 className="card-title">{book.title}</h6>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default AllTheBooks;
