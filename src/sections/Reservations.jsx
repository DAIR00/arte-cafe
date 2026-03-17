import { useState } from 'react';
import './Reservations.css';

export default function Reservas() {
  const [form, setForm] = useState({ name: "", email: "", mensaje: "", fecha: "", tipo: "" });
    const [errors, setErrors] = useState({});
    const [sent, setSent] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = {};

        if (!form.name.trim()) newErrors.name = "Nombre Requerido";
        if (!form.fecha.trim()) newErrors.fecha = "Fecha Requerida";
        if (!form.tipo.trim()) newErrors.tipo = "Tipo de evento requerido";

        if (!form.email.trim()) {
            newErrors.email = "Email Requerido";
        } else if (!/\S+@\S+\.\S+/.test(form.email)) {
            newErrors.email = "Email Invalido";
        }
        if (!form.mensaje.trim()) newErrors.mensaje = "Mensaje Requerido";

        if (Object.keys(newErrors).length === 0) {
            setSent(true);
            setForm({ name: '', email: '', mensaje: '' });
            setErrors({});
            setTimeout(() => setSent(false), 4000);
        } else {
            setErrors(newErrors);
        }
    }

  return (
    <section id="reservas" className="reservas-section">
        {sent && (
                    <div className="success-msg">
                        ¡Gracias, nos pondremos en contacto próximamente
                    </div>
                )}
        <div className="reservas-container">
            <h2 className="section-title">Reserva tu Evento</h2>
            <form onSubmit={handleSubmit} className="reservas-form">
                <input type="text" placeholder="Nombre" className="form-input" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
                <input type="email" placeholder="Email" className="form-input" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
                <input type="number" placeholder="Teléfono" className="form-input" value={form.telefono} onChange={e => setForm({...form, telefono: e.target.value})} required
                 />
                <input type="date" className="form-input" value={form.fecha} onChange={e => setForm({...form, fecha: e.target.value})} required />
            <select className="form-input" value={form.tipo} onChange={e => setForm({...form, tipo: e.target.value})} required>
                <option value="">Tipo de evento</option>
                <option value="cita-romantica">Cita Romantica</option>
                <option value="cumpleaños">Cumpleaños</option>
                <option value="reunión">Reunión</option>
                <option value="otro">Otro</option>
            </select>
                <textarea placeholder="Mensaje" rows="5" className="form-input" value={form.mensaje} onChange={e => setForm({...form, mensaje: e.target.value})}></textarea>
          <button type="submit" className="form-button">Enviar reserva</button>
        </form>
      </div>
    </section>
  );
}