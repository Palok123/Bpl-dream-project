import deletImg from '../../assets/Frame.png'

export default function SelectedPlayer({selectedPlayers,removeSelectedPlayer}){


    return(
        <>
            {
                selectedPlayers.map(player=><div className="flex mt-3 justify-between items-center border border-gray-400 rounded-md p-2">
               <div >
                    <div className="flex gap-2 items-center">
                        <div className='h-20 w-20 rounded-md p-3'>
                            <img className='w-full h-full rounded-md' src={player.image} alt="" />
                        </div>
                        <div>
                            <p className="font-bold text-[24px]">{player.name}</p>
                            <p className="text-gray-500">{player.role}</p>
                        </div>
                    </div>
                
               </div>
               <button onClick={()=>removeSelectedPlayer(player)} ><img src={deletImg} alt="" /></button>
            </div>)
            }
        
        </>
    )
}