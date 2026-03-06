function Toast({ message }) {

  return (

    <div
      className="toast-container position-fixed bottom-0 end-0 p-3"
      style={{ zIndex: 9999 }}
    >

      <div className="toast show align-items-center text-bg-success border-0">

        <div className="d-flex">

          <div className="toast-body">
            {message}
          </div>

          <button
            className="btn-close btn-close-white me-2 m-auto"
            data-bs-dismiss="toast"
          ></button>

        </div>

      </div>

    </div>

  )

}

export default Toast