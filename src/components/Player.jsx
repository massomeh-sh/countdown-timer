import {useRef, useState} from "react";

export default function Player() {
    const inputPlayerName = useRef();
    const [playerName, setPlayerName] = useState('');


    function handleClick() {
        setPlayerName(inputPlayerName.current.value);
        inputPlayerName.current.value = "";
    }

    return (
        <section id="player">
            <h2>Welcome {playerName ? playerName : "unknown entity"} </h2>
            <p>
                <input ref={inputPlayerName} type="text"/>
                <button onClick={handleClick}>Set Name</button>
            </p>
        </section>

    );
}
