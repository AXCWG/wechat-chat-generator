import {Component} from "solid-js";


const GroupBox: Component<{header:string, children:any}>  = (props: {header: string, children:any}) => {
    return <>
        <div class={"relative pt-1"}>
            <div  class={"absolute left-6 top-0 bg-base-100 inline  p-1"}>
                {props.header}
            </div>
            <div class={"m-3 border border-solid border-base-content/50 rounded-sm"} style={{"min-width": "4rem", "min-height": "4rem", }} >
                <div class={"m-2 p-2"}>
                    {props.children}
                </div>

            </div>
        </div>

    </>
}
export default GroupBox;