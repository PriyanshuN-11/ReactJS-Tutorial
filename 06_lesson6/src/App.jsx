import Card from "./components/Card"

function App (){
return (
  <>
  <div className="parent">
    <Card user="Priyanshu Negi" age="29" position ="front-end developer" img="https://images.unsplash.com/photo-1666235729156-7fc93d7922ff?q=80&w=1173&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"/>
    <Card user="Aman singh" age="21" position ="back-end developer" img="https://plus.unsplash.com/premium_photo-1722111091429-dd3dc55979d3?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"/>
    <Card user="Yuvraj singh" age="25" position ="fullstack developer" img="https://images.unsplash.com/photo-1625052254979-e46830d798fc?q=80&w=1194&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"/>
    <Card user="Ayush singh" age="23" position ="DevOps developer" img="https://plus.unsplash.com/premium_photo-1677993186588-d0812c569caa?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"/>
  </div>
  </>
)
}

export default App