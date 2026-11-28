import "./styles/Background.css";
import InvertColorsOffOutlinedIcon from '@mui/icons-material/InvertColorsOffOutlined';
import HideImageOutlinedIcon from '@mui/icons-material/HideImageOutlined';
import bimage1 from "../assets/images/bimage-1.webp";
import bimage2 from "../assets/images/bimage-2.webp";
import bimage3 from "../assets/images/bimage-3.webp";
import bimage4 from "../assets/images/bimage-4.webp";
import bimage5 from "../assets/images/bimage-5.webp";
import bimage6 from "../assets/images/bimage-6.webp";
import bimage7 from "../assets/images/bimage-7.webp";
import bimage8 from "../assets/images/bimage-8.webp";
import bimage9 from "../assets/images/bimage-9.webp";

const backgroundimages={
     "bimage-1": bimage1,
     "bimage-2": bimage2,
     "bimage-3": bimage3,
     "bimage-4": bimage4,
     "bimage-5": bimage5,
     "bimage-6": bimage6,
     "bimage-7": bimage7,
     "bimage-8": bimage8,
     "bimage-9": bimage9,
}
 
function Backgroundoptions( props){
    return(
        <div className="pallet-container" id={props.id} onClick={(e)=>{e.stopPropagation()}} >
            <div className="color-container" id={props.id}>
                <button className="color-buttons"  id={props.id} onClick={props.palletvalueCatcher} value="white"><InvertColorsOffOutlinedIcon /></button>
                <button className="color-buttons"  id={props.id} onClick={props.palletvalueCatcher} style={{backgroundColor:"#496635"}} value="#4a5d3d"></button>
                <button className="color-buttons"  id={props.id} onClick={props.palletvalueCatcher} style={{backgroundColor:"#573667"}} value="#573667"></button>
                <button className="color-buttons"  id={props.id} onClick={props.palletvalueCatcher} style={{backgroundColor:"#692b17"}} value="#692b17"></button>
                <button className="color-buttons"  id={props.id} onClick={props.palletvalueCatcher} style={{backgroundColor:"#365776"}} value="#365776"></button>
                <button className="color-buttons"  id={props.id} onClick={props.palletvalueCatcher} style={{backgroundColor:"#264d3b"}} value="#264d3b"></button>
                <button className="color-buttons"  id={props.id} onClick={props.palletvalueCatcher} style={{backgroundColor:"#5a4f7b"}} value="#5a4f7b"></button>
                <button className="color-buttons"  id={props.id} onClick={props.palletvalueCatcher} style={{backgroundColor:"#67522f"}} value="#67522f"></button>
                <button className="color-buttons"  id={props.id} onClick={props.palletvalueCatcher} style={{backgroundColor:"#4a2a64"}} value="#4a2a64"></button>
                <button className="color-buttons"  id={props.id} onClick={props.palletvalueCatcher} style={{backgroundColor:"#881a3b"}} value="#881a3b"></button>
                <button className="color-buttons"  id={props.id} onClick={props.palletvalueCatcher} style={{backgroundColor:"#030303"}} value="#030303"></button>
                <button className="color-buttons"  id={props.id} onClick={props.palletvalueCatcher} style={{backgroundColor:"#284255"}} value="#284255"></button>
                <button className="color-buttons"  id={props.id} onClick={props.palletvalueCatcher} style={{backgroundColor:"rgb(60, 128, 121)"}} value="rgb(60, 128, 121)"></button>


                {/* <button className="color-buttons"  id={props.id} onClick={props.palletvalueCatcher} value="white"><InvertColorsOffOutlinedIcon /></button>
                <button className="color-buttons"  id={props.id} onClick={props.palletvalueCatcher} style={{backgroundColor:"#FAAFA8"}} value="#FAAFA8"></button>
                <button className="color-buttons"  id={props.id} onClick={props.palletvalueCatcher} style={{backgroundColor:"#E2F6D3"}} value="#E2F6D3"></button>
                <button className="color-buttons"  id={props.id} onClick={props.palletvalueCatcher} style={{backgroundColor:"#F59272"}} value="#F59272"></button>
                <button className="color-buttons"  id={props.id} onClick={props.palletvalueCatcher} style={{backgroundColor:"#FFF8B8"}} value="#FFF8B8"></button>
                <button className="color-buttons"  id={props.id} onClick={props.palletvalueCatcher} style={{backgroundColor:"#B4DDD3"}} value="#B4DDD3"></button>
                <button className="color-buttons"  id={props.id} onClick={props.palletvalueCatcher} style={{backgroundColor:"#D4E4ED"}} value="#D4E4ED"></button>
                <button className="color-buttons"  id={props.id} onClick={props.palletvalueCatcher} style={{backgroundColor:"#AECCDC"}} value="#AECCDC"></button>
                <button className="color-buttons"  id={props.id} onClick={props.palletvalueCatcher} style={{backgroundColor:"#D3BFDB"}} value="#D3BFDB"></button>
                <button className="color-buttons"  id={props.id} onClick={props.palletvalueCatcher} style={{backgroundColor:"#F6E2DD"}} value="#F6E2DD"></button>
                <button className="color-buttons"  id={props.id} onClick={props.palletvalueCatcher} style={{backgroundColor:"#E9E3D4"}} value="#E9E3D4"></button>
                <button className="color-buttons"  id={props.id} onClick={props.palletvalueCatcher} style={{backgroundColor:"#EFEFF1"}} value="#EFEFF1"></button>
                <button className="color-buttons"  id={props.id} onClick={props.palletvalueCatcher} style={{backgroundColor:"#DDEAED"}} value="#DDEAED"></button> */}

            </div>
            <hr />
            <div className="background-image-container" id={props.id}>
                <button className="background-image-buttons" onClick={() => props.imagevaluecatcher(props.id, "null")} id={props.id} value="null" ><HideImageOutlinedIcon /></button>
                <button className="background-image-buttons" onClick={() => props.imagevaluecatcher(props.id, "bimage-1")}  id={props.id}  value="bimage-1"> <img  src={bimage1}   className="image"  /></button>
                <button className="background-image-buttons" onClick={() => props.imagevaluecatcher(props.id, "bimage-2")}  id={props.id}  value="bimage-2"> <img  src={bimage2}   className="image" /></button>
                <button className="background-image-buttons" onClick={() => props.imagevaluecatcher(props.id, "bimage-3")}  id={props.id}  value="bimage-3"> <img  src={bimage3}   className="image"/></button>
                <button className="background-image-buttons" onClick={() => props.imagevaluecatcher(props.id, "bimage-4")}  id={props.id}  value="bimage-4"> <img  src={bimage4}  className="image"/></button>
                <button className="background-image-buttons" onClick={() => props.imagevaluecatcher(props.id, "bimage-5")}  id={props.id}  value="bimage-5"> <img  src={bimage5}   className="image"/></button>
                <button className="background-image-buttons" onClick={() => props.imagevaluecatcher(props.id, "bimage-6")}  id={props.id}  value="bimage-6"> <img  src={bimage6}   className="image"/></button>
                <button className="background-image-buttons" onClick={() => props.imagevaluecatcher(props.id, "bimage-7")}  id={props.id}  value="bimage-7"> <img  src={bimage7}   className="image"/></button>
                <button className="background-image-buttons" onClick={() => props.imagevaluecatcher(props.id, "bimage-8")}  id={props.id}  value="bimage-8"> <img  src={bimage8}   className="image"/></button>
                <button className="background-image-buttons" onClick={() => props.imagevaluecatcher(props.id, "bimage-9")}  id={props.id}  value="bimage-9"> <img  src={bimage9}   className="image"/></button>

            </div>


        </div>

    )
}
export default Backgroundoptions ;
export { backgroundimages };