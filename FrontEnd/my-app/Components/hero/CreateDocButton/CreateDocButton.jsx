'use client';
import { use } from "react";
import styles from "./CreateDocButton.module.css"
export default function CreateDocButton(){
    const handleClick = ()=>{
        window.location.href = "/docs/1";
    }
    return(
        <>
            <button type="button" className={styles.button} onClick={handleClick}>
                <div className={styles.div}>
                    Create Document
                </div> 
                <img className={styles.img} src="/PlusCreate.png" alt="" />
            </button>
        </>
    );
}