import {FaEnvelope, FaHome, FaInfoCircle, FaServicestack} from "react-icons/fa"

const navlink=[
  {
    name:"Home",
    icon:<FaHome/>,
    href:"#"
  },
  {
    name:"About",
    icon:<FaInfoCircle/>,
    href:"#"
  },
  {
    name:"service",
    icon:<FaServicestack/>,
    href:"#"
  },
  {
    name:"Contact",
    icon:<FaEnvelope/>,
    href:"#"
  },
];

function Navbar()
{
  return(
    <nav className="bg-gray-900 text-white p-4">
       <div className="  container mx-auto flex items-center justify-between ">
        <h1 className="text-2xl font-bold">Mywebsite</h1>  
        <ul  className="flex space-x-6">
          {
            navlink.map((link,index)=>(
              <li key={index}>
                <a href={link.href} className="flex items-center hover:text-blue-400 gap-1">
                  {link.icon}
                  {
                    link.name
                  }

                </a>
              </li>
            ))
          }
          
        </ul>

       </div>

    </nav>
  );
    
 
}
export default Navbar;