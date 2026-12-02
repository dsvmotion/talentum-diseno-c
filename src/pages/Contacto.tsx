import { useRef, useState, type FormEvent } from "react";
import { contact } from "@/data/content";
import { PageHeader } from "@/components/Chrome";

export default function Contacto() {
  const [help, setHelp] = useState("");
  const email = useRef<HTMLInputElement | null>(null);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const input = email.current;
    if (input && !input.checkValidity()) {
      input.setAttribute("aria-invalid", "true");
      setHelp("Ese correo parece incompleto. Escríbelo como nombre@empresa.com.");
      input.focus();
      return;
    }
    input?.removeAttribute("aria-invalid");
    if (!form.dataset.endpoint) {
      setHelp("No se ha enviado nada: este formulario es un prototipo y todavía no está conectado.");
    }
  }

  return (
    <>
      <PageHeader title="Contacto" lede="Cuéntanos a qué se enfrenta tu organización." stage={1} />
      <section className="contact" aria-label="Datos y formulario de contacto">
        <div className="container contact__grid">
          <dl className="contact__data">
            <div>
              <dt>Estudio</dt>
              <dd>
                {contact.name}
                <br />
                {contact.street}
                <br />
                {contact.place}
              </dd>
            </div>
            <div>
              <dt>Teléfono</dt>
              <dd>
                <a href={`tel:${contact.tel}`}>{contact.phone}</a>
              </dd>
            </div>
            <div>
              <dt>Correo</dt>
              <dd>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </dd>
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd>
                <a href={contact.wa} target="_blank" rel="noreferrer">
                  Escribir por WhatsApp
                </a>
              </dd>
            </div>
          </dl>
          <form className="form" data-endpoint="" noValidate onSubmit={submit}>
            <div className="field">
              <label htmlFor="nombre">Nombre</label>
              <input id="nombre" name="nombre" type="text" autoComplete="name" required />
            </div>
            <div className="field">
              <label htmlFor="correo">Correo</label>
              <input id="correo" name="correo" type="email" autoComplete="email" inputMode="email" required ref={email} aria-describedby="form-help" />
            </div>
            <div className="field">
              <label htmlFor="mensaje">Qué enfrenta tu organización</label>
              <textarea id="mensaje" name="mensaje" rows={5} />
            </div>
            <button className="btn" type="submit">
              Enviar mensaje
            </button>
            <p className="form__help" id="form-help" aria-live="polite">
              {help}
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
