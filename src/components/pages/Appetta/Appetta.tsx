"use client";

import { GiWinterHat } from "react-icons/gi";
import AudioButton from "../../atoms/AudioButton/AudioButton";
import {sounds, specials} from "./sounds";
import './appetta.scss'

const Appetta = () => {
    return (
        <main className="container-fluid h-100 appetta__container">
            <div className="row">
                <div className="col">
                    <div className="text-center text-danger display-1"><GiWinterHat aria-hidden="true" /></div>
                    <h1 className="text-center">Appetta</h1>
                    <p className="text-center h5">A Christmas gift for Sergio</p>
                </div>
            </div>
            <div className="row mt-3">
                <h2 className="visually-hidden">Sounds</h2>
                {/* The sound titles are Italian. */}
                <div className="col" lang="it">
                    {sounds.map((item, index) => <AudioButton key={item.title} item={{...item, index}}/>)}
                </div>
            </div>
            <div className="row mt-5">
                <h2 className="text-center h6">Bonus</h2>
            </div>
            <div className="row mt-1">
                <div className="col" lang="it">
                    {specials.map((item, index) => <AudioButton key={item.title} item={{...item, index}}/>)}
                </div>
            </div>
        </main>
    )
}

export default Appetta