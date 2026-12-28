import React from 'react';
import styles from './ModalConfirmacion.module.css';


const ModalConfirmacion = ({ mensaje, onConfirm, onCancel }) => {
    

    return(
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <p>{mensaje}</p>
                <div className={styles.botones}>
                    <button className={styles.no} onClick={onCancel}>
                        NO
                    </button>
                    <button className={styles.si} onClick={onConfirm}>
                        SI
                    </button>
                </div>
            </div>
        </div>
    );
};


export default ModalConfirmacion;