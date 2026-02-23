import navLogo from "../../assets/logo.png";
import dollarLogo from "../../assets/dollar-1.png";
import bgShadow from "../../assets/bg-shadow.png";
import bannerMain from "../../assets/banner-main.png";

export default function({availeAbleBalance}){
    
    return (<>
        <nav className="flex justify-between items-center px-3 py-2">
            <div>
                <a ><img src={navLogo}></img></a>
            </div>
           
            <div className="flex gap-10  items-center">
                    <ul className="flex gap-10">
                       <li><a href="#">Home</a></li>
                       <li><a href="#">Fixture</a></li>
                       <li><a href="#">Teams</a></li>
                       <li><a href="#">Schedules</a></li>
                   </ul>
                <button className="btn font-semibold"><span>{availeAbleBalance}</span><img src={dollarLogo} alt="" /></button>
               
            </div>
            
        </nav>
        <div >
            <div className="rounded-2xl bg-cover bg-center h-100 w-full" style={{ backgroundImage: `url(${bgShadow})` }}>
              <div className="flex justify-center">
                 <img src={bannerMain} alt="" />
              </div>
               <h3 className="mt-5 text-4xl font-bold text-center">Assemble Your Ultimate Dream 11 Cricket Team</h3>
               <p className="mt-5 text-center text-xl font-semibold">Beyond Boundaries Beyond Limits</p>
               <div className="mt-5">
                <button className=" btn btn-primary block mx-auto mt-5">Claim Free Credit</button>
               </div>
            </div>
        </div>
        </>
    )
}