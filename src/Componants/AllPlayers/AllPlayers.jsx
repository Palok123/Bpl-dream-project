import { use } from "react"
import PlayerCard from "../PlayerCard/PlayerCard.jsx";
export default function AllPlayers({fetchedPlayersPromise,handleAvailAbleBalance,handleSelectedPlayer}){
    const players = use(fetchedPlayersPromise);
    
   return (
    <div className="grid grid-cols-3 gap-4 my-6">
        {
            players.map(player=><PlayerCard handleAvailAbleBalance={handleAvailAbleBalance}  player={player} handleSelectedPlayer={handleSelectedPlayer}></PlayerCard>)
        }
    </div>
   )
}