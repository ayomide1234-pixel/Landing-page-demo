import image from "./assets/img2.png"

const Content = () => {

    const font2 = {
      "font-family": "Inter"
   }

    return (
        <>
            <div className="flex w-full h-full items-center justify-center ">
                <div>
                    <h1 className="text-6xl font-bold" style={font2}>Start here.</h1>
                    <h1 className="text-6xl font-bold" style={font2}>Scale anywhere.</h1>
                    <p className="w-150 mt-2 mb-2">
                        Lorem ipsum dolor sit amet consectetur,
                        adipisicing elit. Iusto quae dignissimos
                        velit expedita accusantium corrupti
                        praesentium excepturi quibusdam dolores,
                        vero ipsum quam labore ab est aspernatur.
                    </p>
                    <button className="cursor-pointer mt-2.5 border-2 p-2 w-30 font-semibold" style={font2}>Get Started</button>
                </div>
                <img src={image} alt="eth-pic" className="w-65 ml-6" />
            </div>
        </>
    );
}

export default Content; 