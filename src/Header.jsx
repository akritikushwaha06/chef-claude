import chefIcon from "./images/chef-claude-icon.png"
import "./App.css";

export default function Header() {
    return (
        <header>
            <img src={chefIcon} alt="Chef Claude logo" />
            <h1>Chef Claude</h1>
        </header>
    )
} 