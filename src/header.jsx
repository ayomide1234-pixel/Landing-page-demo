const Header = () => {
   const font = {
       "font-family": "poppins"
   }
    return ( 
        <>
        <header className=" flex justify-between items-center pt-5 pb-5 pl-20 pr-20" style={font}>
        <h1 className="font-semibold text-3xl cursor-pointer">Scala</h1>
         <div className="flex space-x-7">
          <a href="/">Explore</a>
          <a href="/">Tools</a>
          <a href="/">Products</a>
          <a href="/">Career</a>
          <div className="h-8 w-1 bg-black font-light"></div>
          <a href="/">Get Started</a>
         </div>
        </header>
        </>
     );
}
 
export default Header;