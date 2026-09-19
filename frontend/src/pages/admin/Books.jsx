import { Link } from "react-router-dom";

import foodImg from '/src/assets/food.jpg';


function Books(){
    return(
        <>

        <div className="max-w-sm rounded-2xl ocerflow-hidden shadow-lg border-gray-200 bg-white p4 transition-transform duration-300 hover :105">
        
            <div className=" w-full h-48 overflow-hidden rounded-xl bg-gray-200 flex items-center justify-center">
            <img
            src={foodImg}
            alt="wirless"
            className="w-full h-full object-cover"
            /> 
            




            </div>



        </div>
        
        
        </>
    );

}

export default Books;
