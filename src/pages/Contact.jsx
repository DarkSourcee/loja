import Form from "../components/Form/Form"

function Contact() {
  return (

    <section className="py-5">

      <div className="container">

        <h2 className="text-center mb-5">
          Fale Conosco
        </h2>

        <Form
            title="Fale Conosco"
            buttonText="Enviar mensagem"
            fields={[
                {
                    label: "Nome",
                    name: "nome",
                    type: "text",
                    placeholder: "Digite seu nome",
                    required: true
                },
                {
                    label: "Email",
                    name: "email",
                    type: "email",
                    placeholder: "Digite seu email",
                    required: true
                },
                {
                    label: "Telefone",
                    name: "telefone",
                    type: "tel",
                    placeholder: "Digite seu telefone"
                },
                {
                    label: "Mensagem",
                    name: "mensagem",
                    type: "textarea",
                    placeholder: "Digite sua mensagem",
                    required: true
                }
            ]}
        />

      </div>

    </section>

  )
}

export default Contact