import Alert from "react-bootstrap/Alert";

function BasicExample() {
  return (
    <>
      <div className="mt-4 mx-4">
        <Alert variant="success">Welcome — check out our library!</Alert>
        <h2 className="text-muted mx-2">
          Find the best books at the best prices!
        </h2>
      </div>
    </>
  );
}

export default BasicExample;
