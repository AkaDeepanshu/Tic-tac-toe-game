import React , { useState } from "react";
import Square from "./Square";

function Board (){

    const [state , setState] = useState(Array(9).fill(null));
    const [isX , setX] = useState(true);
    
    const checkWinner = () =>{
        const WinnerLogic = [
            [0,1,2],
            [3,4,5],
            [6,7,8],
            [0,3,6],
            [1,4,7],
            [2,5,8],
            [0,4,8],
            [2,4,6],
        ]

        for(let logic of WinnerLogic){
            const [a,b,c] = logic;
            if(state[a] !==null && state[a] === state[b] && state[a]===state[c]){
                return state[a];
            }
        }
        return null;
    }

    const isWinner = checkWinner();

    const checkDraw = ()=>{
        return state.every(square => square !==null) && isWinner===null
    }

    const isDraw = checkDraw();

    function handleClick(index) {
        if(state[index]!==null) return;
        const newState = [...state];
        newState[index] = isX ? "X" : "O";
        setState(newState);
        setX(!isX)
    }

    function handleReset(){
        setState(Array(9).fill(null))
    }

    return (<div className="container">
        {(isWinner !== null) ? <div className="winner"> <h1>{isWinner} has won the game</h1> <button onClick={()=>handleReset()}> Play Again</button></div> 
        : (isDraw !==false) ? <div className="winner"> <h1>Match Draw</h1> <button onClick={()=>handleReset()}> Play Again</button></div>
        :<div className="parent">
            <h1>Player {isX ? "X" : "O"} to move</h1>
            <div className="board">
            <div className="board-row">
                <Square onClick={()=>handleClick(0)}  value={state[0]} />
                <Square onClick={()=>handleClick(1)}  value={state[1]} />
                <Square onClick={()=>handleClick(2)}  value={state[2]}/>
            </div>
            <div className="board-row">
                <Square onClick={()=>handleClick(3)}  value={state[3]} />
                <Square onClick={()=>handleClick(4)}  value={state[4]} />
                <Square onClick={()=>handleClick(5)}  value={state[5]} />
            </div>
            <div className="board-row">
                <Square onClick={()=>handleClick(6)}  value={state[6]} />
                <Square onClick={()=>handleClick(7)}  value={state[7]} />
                <Square onClick={()=>handleClick(8)}  value={state[8]} />
            </div>
        </div>
        </div>}
    </div>
    )

}

export default Board;