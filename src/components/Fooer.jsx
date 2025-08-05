import { FaFacebook,FaInstagram,FaTwitter } from "react-icons/fa";
function Fooer (){
    return(
         <footer className="bg-gray-900 text-white text-center">
        <p className="p-3">
           Trends &copy;2025 MyWebsite.All Rights Reserved.
        </p>
        <div className="flex flex-row items-center justify-center gap-2 mt-2 ">
            <a className="flex items-center gap-1 hover:text-blue-500" href="#"><FaFacebook/>Facbook</a>
            <a className="flex items-center gap-1 hover:text-blue-500" href="#"><FaInstagram/>Instagram</a>
            <a className="flex items-center gap-1  hover:text-blue-500" href="#"><FaTwitter/>Twitter</a>
        </div>
    </footer>
    );
};
export default Fooer;