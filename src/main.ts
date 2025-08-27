import "./style.css";
import { getData } from "./updateUI";
import { updateMainUI } from "./updateUI";

getData("https//api.github.com/users/")
    .then((data) => {
        console.log(data);
        updateMainUI(data);
    })
    .catch((error) => {
    console.log(error)
})