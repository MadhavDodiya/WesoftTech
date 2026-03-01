const LoadingSpinner = ({ text = "Loading..." }) => (
  <div className="d-flex justify-content-center align-items-center py-5">
    <div className="text-center">
      <div className="spinner-border text-info" role="status" />
      <p className="mt-3 mb-0 text-muted">{text}</p>
    </div>
  </div>
);

export default LoadingSpinner;
