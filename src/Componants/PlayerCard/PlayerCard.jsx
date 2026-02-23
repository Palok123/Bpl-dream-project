import manLogo from '../../assets/Vector.png';
import flag from '../../assets/flag.png';
import { useState } from 'react';
export default function({player,handleAvailAbleBalance,handleSelectedPlayer}){
    const [isSelected,setIsSelected] = useState(false);
    const handleIsSelected = ()=>{
      setIsSelected(!isSelected);
    }
    return (
       <div className="p-3 border-2 border-gray-300 rounded-sm shadow-sm">
          <div className="  rounded-md  h-60 w-full ">
            <img className="h-full w-full rounded-md" src={player.image} alt="" />
          </div>
          <div className='flex items-center mt-5 gap-3'>
             <img className='h-7 w-7 ' src={manLogo} alt="Player Logo" />
             <p className='font-semibold text-xl'>{player.name}</p>
          </div>
          <div className='flex pb-2 justify-between items-center border-b-2 border-gray-300'>
                <div className='flex items-center gap-2 mt-2'>
                    <img src={flag} alt="Player Flag" />
                    <small className='text-gray-500'>{player.country}</small>
                </div>
                <div className='bg-gray-200 px-2 py-1 rounded-sm text-sm'>
                    {player.role}
                </div>
          </div>
          <p className='font-semibold'>Rating: {player.rating}</p>
          <div className='flex justify-between items-center'>
            <p className='font-semibold'>Price: ${player.price}</p>
            <button disabled={isSelected} onClick={()=>{
              handleSelectedPlayer(player);
              handleAvailAbleBalance(player);
             handleIsSelected();

            }} className='btn text-[12px] text-gray-700'>Choose Player</button>
          </div>
       </div>
    )
}