import React, { useState } from 'react';
import styles from './GestionPedidos.module.css';
import ModalConfirmacion from '../components/ModalConfirmacion';

const GestionPedidos = () => {
    const [form, setForm] = useState({
        client: '',
        deliveryDate: '',
        compoundType: '',
        activity: '',
        unit: '',
        requiredTime: '',
        physicalState: ''
    });

    const [showModal, setShowModal] = useState(false);
    const isFormValid = Object.values(form).every((value) => value.trim() !== '');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleSubmit = () => setShowModal(true);

    const confirmSubmission = () => {
        setShowModal(false);
        setForm({
            client: '',
            deliveryDate: '',
            compoundType: '',
            activity: '',
            unit: '',
            requiredTime: '',
            physicalState: ''
        });
    };

    return (
        <div className={styles.contenedor}>
            <h2 className={styles.titulo}>Order Management</h2>
            <div className={styles.card}>
                <h3>New Dispatch Order</h3>

                <div className={styles.formulario}>
                    <div className={styles.columna}>
                        <label>Client / Facility</label>
                        <input
                            name="client"
                            value={form.client}
                            onChange={handleChange}
                            placeholder="e.g. Regional Medical Center"
                        />

                        <label>Delivery Date</label>
                        <input
                            name="deliveryDate"
                            type="date"
                            value={form.deliveryDate}
                            onChange={handleChange}
                        />

                        <label>Radiopharmaceutical Type</label>
                        <input
                            name="compoundType"
                            value={form.compoundType}
                            onChange={handleChange}
                            placeholder="e.g. FDG-18"
                        />

                        <label>Requested Activity</label>
                        <div className={styles.actividadUnidad}>
                            <input
                                name="activity"
                                value={form.activity}
                                onChange={handleChange}
                                placeholder="e.g. 10"
                            />

                            <select
                                name="unit"
                                value={form.unit}
                                onChange={handleChange}
                            >
                                <option value="">Unit</option>
                                <option value="mCi">mCi</option>
                                <option value="Ci">Ci</option>
                            </select>
                        </div>
                    </div>

                    <div className={styles.columna}>
                        <label>Physical State</label>
                        <select
                            name="physicalState"
                            value={form.physicalState}
                            onChange={handleChange}
                        >
                            <option value="">Select state</option>
                            <option value="liquid">Liquid</option>
                            <option value="solid">Solid</option>
                        </select>

                        <label>Required Time</label>
                        <input
                            name="requiredTime"
                            type="time"
                            value={form.requiredTime}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className={styles.acciones}>
                    <button
                        className={styles.boton}
                        disabled={!isFormValid}
                        onClick={handleSubmit}
                    >
                        Submit Order
                    </button>
                </div>
            </div>

            {showModal && (
                <ModalConfirmacion
                    mensaje="Are you sure you want to submit this dispatch order?"
                    onConfirm={confirmSubmission}
                    onCancel={() => setShowModal(false)}
                />
            )}
        </div>
    );
};

export default GestionPedidos;
