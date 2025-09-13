import eth2 from "./assets/img2.png"

const Box = () => {
    return ( 
        <>
        <div className="w-60 h-50 border-2 m-3 mt-6">
          <img src={eth2} width="40" className="relative left-45 top-2.5"  />
          <p className="font-semibold ml-10">
            500+<br />
            ideas <br /> for launching
          </p>
        </div>
        </>
     );
}
 
export default Box;