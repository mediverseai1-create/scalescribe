import Crud from "@/components/Crud";
export default function P(){return <Crud table="knowledge_docs" title="Knowledge base" fields={[{key:"title",label:"Document title"},{key:"body",label:"Paste source text",area:true}]} show={["title","body"]}/>}
