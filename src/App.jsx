
import { Suspense, useState } from 'react';
import './App.css'
import Navbar  from './Componants/Navbar/Navbar';
import AllPlayers  from './Componants/AllPlayers/AllPlayers';
import SelectedPlayer from './Componants/SelectedPlayer/SelectedPlayer.jsx';  
const PlayersPromise = async()=>{
  const res = await fetch('/PlayersData.json');
  return await res.json();
}
const fetchedPlayersPromise = PlayersPromise();

function App() {
  
  const [toggole,settoggle]=useState(false);
  const [availeAbleBalance,setAvailAbleBalance] = useState(100000000);
  const [selectedPlayers,setSelectedPlayers] = useState([]);
  
  const changeState=()=>{
    settoggle(!toggole);
  }
  
const handleAvailAbleBalance = (player)=>{
  if(availeAbleBalance>=player.price)
  {
    setAvailAbleBalance(availeAbleBalance-player.price);
    return;
  }
  alert("Insufficient money");
}
const handleSelectedPlayers = (player)=>{

      const newSelectedPlayers = [...selectedPlayers,player];
      setSelectedPlayers(newSelectedPlayers);

}
const removeSelectedPlayer = (player)=>{
  const newSelectedPlayers = selectedPlayers.filter(p=>p.name!==player.name);
  setSelectedPlayers(newSelectedPlayers);
}

console.log(selectedPlayers.length);
  return (
  <>
      <div className='max-w-300 mx-auto'>
          <Navbar availeAbleBalance={availeAbleBalance}></Navbar>
          <div className='flex justify-between mt-6 items-center'>
              <h2 className='font-bold text-xl'>{toggole ? `Selected Players(${selectedPlayers.length})` : "Available Players"}</h2>
               <div>
                   <button onClick={changeState} className={`px-3 py-2 font-semibold  border-r-0 rounded-l-xl ${!toggole ? 'bg-[#E7FE29]' : 'bg-white text-gray-400'}`}>Available</button>
                   <button onClick={changeState} className={`px-3 py-2 font-semibold border-l-0 rounded-r-xl ${toggole ? 'bg-[#E7FE29]' : 'bg-white text-gray-400'}`}>Selected<span>({selectedPlayers.length})</span></button>
              </div>
         </div>
         {
           toggole ? <SelectedPlayer selectedPlayers={selectedPlayers} removeSelectedPlayer={removeSelectedPlayer}></SelectedPlayer> : <Suspense fallback={<div>Loading</div>}>
          <AllPlayers handleAvailAbleBalance={handleAvailAbleBalance} fetchedPlayersPromise={fetchedPlayersPromise} handleSelectedPlayer={handleSelectedPlayers} ></AllPlayers>    
         </Suspense>
         }
        
         
         
     </div>




</>)
}

export default App
