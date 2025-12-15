import React from "react";
import './../../styles/index.css'
import { useState } from 'react'
//create your first component
const Semaforo = () => {

	const [color, setColor] = useState("roja")

	const alternarColor = () => {
		if (color === "roja"){
			setColor("amarilla")
		}else if (color === "amarilla"){
			setColor("verde")
		}else if (color === "verde"){
			setColor("roja")
		}
	}

	return (
		
		<div className="contenedor">
			<div className="soporte-semaforo"></div>
		<div className="semaforo">
			<div
				onClick={() => setColor("roja")}
				className={"luz-roja" + (color === "roja" ? " selected" : "")}>

			</div>
			<div
				onClick={() => setColor("amarilla")}
				className={"luz-amarilla" + (color === "amarilla" ? " selected" : "")}>

			</div>
			<div 
			onClick={() => setColor("verde")}
			className={"luz-verde" + (color === "verde" ? " selected" : "")}>

			</div>
		</div>
		<button onClick={alternarColor} className="btn btn-danger mt-2">Cambiar Color</button>
		</div>
		

	);
};

export default Semaforo;