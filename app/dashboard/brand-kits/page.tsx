import Crud from "@/components/Crud";
export default function P(){return <Crud table="brand_kits" title="Brand kits" fields={[{key:"name",label:"Kit name"},{key:"voice",label:"Voice and tone",area:true},{key:"facts",label:"Approved facts",area:true},{key:"banned",label:"Phrases to avoid"}]} show={["name","voice"]}/>}
