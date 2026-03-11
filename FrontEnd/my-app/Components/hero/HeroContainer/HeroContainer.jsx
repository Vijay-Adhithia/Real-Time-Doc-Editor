import HeroTitle from "../HeroTitle/HeroTitle";
import CreateDocButton from "../CreateDocButton/CreateDocButton";
import styles from "./HeroContainer.module.css"
export default function HeroContainer(){
    return(
        <div className={styles.container}>
            <HeroTitle/>
            <CreateDocButton/>
        </div>
        
    );
}