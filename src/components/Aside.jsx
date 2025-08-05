import{FaBook, FaReact, FaRocket} from "react-icons/fa"
const links=[
    {
        name:"vite-documentation",
        icon:<FaBook/>,
        href:"#",

    },
     {
        name:"React Guide",
        icon:<FaReact/>,
        href:"#",

    },
     {
        name:"Frontend Trends",
        icon:<FaRocket/>,
        href:"#",

    }
];

function Aside(){
    return(
    <aside className="container bg-gray-400 rounded shadow-md p-6 w-full h-full">
        <h2 className="text-3xl font-bold">Related Links</h2>
        <ul className="mt-2 space-y-2">
            {links.map((link)=>(
            <li>
                <a className="flex items-center gap-1 hover:underline text-blue-200 font-semibold" href={link.href}>
                    {link.icon}
                    {link.name}
                    </a>
                    </li>
       

        ))}
         </ul>
        
    </aside>
    );
}
export default Aside;