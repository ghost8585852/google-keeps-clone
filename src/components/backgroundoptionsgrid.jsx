import "./styles/Background.css";
import InvertColorsOffOutlinedIcon from '@mui/icons-material/InvertColorsOffOutlined';
import HideImageOutlinedIcon from '@mui/icons-material/HideImageOutlined';
import { backgroundimages as b } from "./backgroundimages.js";

function Backgroundoptions( props){
    return(
        <div className="pallet-container" id={props.id} onClick={(e)=>{e.stopPropagation()}} >
            <div className="color-container" id={props.id}>
                <button className="color-buttons"  id={props.id} onClick={props.palletvalueCatcher} value="rgb(44, 44, 44)"><InvertColorsOffOutlinedIcon /></button>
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
                <button className="background-image-buttons" onClick={() => props.imagevaluecatcher(props.id, "bimage-1")}  id={props.id}  value="bimage-1"> <img  src={b["bimage-1"]}   className="image"  /></button>
                <button className="background-image-buttons" onClick={() => props.imagevaluecatcher(props.id, "bimage-2")}  id={props.id}  value="bimage-2"> <img  src={b["bimage-2"]}   className="image" /></button>
                <button className="background-image-buttons" onClick={() => props.imagevaluecatcher(props.id, "bimage-3")}  id={props.id}  value="bimage-3"> <img  src={b["bimage-3"]}   className="image"/></button>
                <button className="background-image-buttons" onClick={() => props.imagevaluecatcher(props.id, "bimage-4")}  id={props.id}  value="bimage-4"> <img  src={b["bimage-4"]}  className="image"/></button>
                <button className="background-image-buttons" onClick={() => props.imagevaluecatcher(props.id, "bimage-5")}  id={props.id}  value="bimage-5"> <img  src={b["bimage-5"]}   className="image"/></button>
                <button className="background-image-buttons" onClick={() => props.imagevaluecatcher(props.id, "bimage-6")}  id={props.id}  value="bimage-6"> <img  src={b["bimage-6"]}   className="image"/></button>
                <button className="background-image-buttons" onClick={() => props.imagevaluecatcher(props.id, "bimage-7")}  id={props.id}  value="bimage-7"> <img  src={b["bimage-7"]}   className="image"/></button>
                <button className="background-image-buttons" onClick={() => props.imagevaluecatcher(props.id, "bimage-8")}  id={props.id}  value="bimage-8"> <img  src={b["bimage-8"]}   className="image"/></button>
                <button className="background-image-buttons" onClick={() => props.imagevaluecatcher(props.id, "bimage-9")}  id={props.id}  value="bimage-9"> <img  src={b["bimage-9"]}   className="image"/></button>
            </div>
        </div>

    )
}
export default Backgroundoptions ;