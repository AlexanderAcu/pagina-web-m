import React, { useState, useEffect, useRef } from 'react';

const TestClassModal = ({ buttonId }) => { // Ahora recibe el ID del botón directamente
    const [isOpen, setIsOpen] = useState(false);
    const modalRef = useRef(null); // Ref para el div principal del modal

    // Efecto para manejar el scroll del body
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [isOpen]);

    // Efecto para adjuntar el evento de clic al botón
    useEffect(() => {
        const triggerButton = document.getElementById(buttonId);
        if (triggerButton) {
            const handleButtonClick = (e) => {
                e.preventDefault(); // Evita que el enlace salte
                setIsOpen(true);
            };
            triggerButton.addEventListener('click', handleButtonClick);

            // Limpieza del event listener al desmontar
            return () => {
                triggerButton.removeEventListener('click', handleButtonClick);
            };
        }
    }, [buttonId]); // Depende del buttonId para re-ejecutar si cambia (no debería en este caso)


    const handleClose = (e) => {
        // Cierra el modal si se hace clic en el overlay o el botón de cerrar
        if (e.target.className === 'modal-overlay' || e.target.className === 'modal-close-button') {
            setIsOpen(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());
        console.log('Datos del formulario de Clase de Prueba:', data);
        alert('¡Gracias! Tu solicitud de clase de prueba ha sido enviada. Nos pondremos en contacto contigo pronto.');
        setIsOpen(false); // Cerrar el modal después de enviar
        e.target.reset(); // Limpiar el formulario
    };

    if (!isOpen) return null;

    return (
        <div ref={modalRef} className="modal-overlay" onClick={handleClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}> {/* Evita que el clic en el contenido cierre el modal */}
                <button className="modal-close-button" onClick={handleClose}>&times;</button>
                <h2>Reservá tu Clase de Prueba Gratuita</h2>
                <p>Completa el formulario y nos contactaremos contigo para coordinar tu primera clase en Magno Gym.</p>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="name">Nombre y Apellido:</label>
                        <input type="text" id="name" name="name" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">Email:</label>
                        <input type="email" id="email" name="email" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="phone">Teléfono / WhatsApp:</label>
                        <input type="tel" id="phone" name="phone" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="message">Mensaje (opcional):</label>
                        <textarea id="message" name="message" rows="3"></textarea>
                    </div>
                    <button type="submit" className="button primary-button">ENVIAR SOLICITUD</button>
                </form>
            </div>
        </div>
    );
};

export default TestClassModal;