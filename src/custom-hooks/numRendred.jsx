import { useRef } from "react";
const style = {

}
export default function NumberOfTimesRendered() {
    const rendered = useRef(0);
    rendered.current = rendered.current+1;
    return <>
        <style>{`
            .tablet {
                background: lightblue;
                padding: 5px 10px;
                border-radius: 5px;
                font-size: 12px;
            }
        `}</style>
        <span className="tablet">{rendered.current}</span>
    </>
}