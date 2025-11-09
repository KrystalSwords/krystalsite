import "./styles.css";
import { links } from "./links.js";

export default function BarMenu() {
    return (
        <div className='barmenu' >
            {links.map((item) => (
                <a href={item.link} className='menuitem' >{item.name}</a>
            ))}
        </div>
        
    );
}