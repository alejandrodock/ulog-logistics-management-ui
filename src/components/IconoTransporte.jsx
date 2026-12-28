import  React from 'react';
import icono from '../assets/icons/transporte.svg';

const IconoTransporte = ({ size = 32, alt = 'Icono de Transporte', style ={} }) => {
    return (
        <img
        src={icono}
        alt={alt}
        width={size}
        height={size}
        style={{display: 'inline-block', verticalAlign: 'middle', ...style}}
        />
    );
};


export default IconoTransporte;