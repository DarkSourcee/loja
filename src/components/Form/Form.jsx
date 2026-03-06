function Form({ fields, title, buttonText }) {

  return (
    <div className="card shadow border-0">
      <div className="card-body">

        <h4 className="mb-4">{title}</h4>

        <form>

          {fields.map((field, index) => (

            <div key={index} className="mb-3">

              <label className="form-label fw-semibold">
                {field.label}

                {/* mostra obrigatório */}
                {field.required && (
                  <span className="text-danger ms-1">*</span>
                )}
              </label>

              {field.type === "textarea" ? (

                <textarea
                  name={field.name}
                  className="form-control"
                  rows="4"
                  placeholder={field.placeholder}
                  required={field.required}
                />

              ) : (

                <input
                  type={field.type}
                  name={field.name}
                  className="form-control"
                  placeholder={field.placeholder}
                  required={field.required}
                />

              )}

            </div>

          ))}

          <button type="submit" className="btn btn-dark w-100">
            {buttonText}
          </button>

        </form>

      </div>
    </div>
  )
}

export default Form